const firebaseConfig = {
    apiKey: window.firebaseVars?.apiKey || "",
    authDomain: window.firebaseVars?.authDomain || "",
    projectId: window.firebaseVars?.projectId || "",
    appId: window.firebaseVars?.appId || ""
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();
provider.addScope('https://www.googleapis.com/auth/userinfo.profile');

window.onload = function () {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('abrirLogin')) {
        fazerLoginGoogle();
    }
};

function fazerLoginGoogle() {
    auth.signInWithPopup(provider)
        .then((result) => {
            const user = result.user;
            const credential = result.credential;
            const accessToken = credential.accessToken;

            console.log("1. Pop-up fechado. Usuário autenticado:", user.email);

            fetch('/login-google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    uid: user.uid,
                    email: user.email,
                    nome: user.displayName,
                    foto: user.photoURL,
                    google_token: accessToken
                })
            })
                .then(response => {
                    console.log("2. Resposta do servidor recebida com status:", response.status);
                    return response.json();
                })
                .then(data => {
                    console.log("3. Dados processados:", data);
                    if (data.status === "sucesso") {
                        window.location.replace('/');
                    } else {
                        alert("Erro ao logar: " + data.mensagem);
                    }
                })
                .catch(err => {
                    console.error("Erro na comunicação com o servidor:", err);
                    alert("Erro ao conectar com o servidor para finalizar o login.");
                });
        })
        .catch((error) => {
            console.error("Erro no pop-up do Google:", error.code, error.message);
            if (error.code === 'auth/popup-blocked') {
                alert("O pop-up de login foi bloqueado pelo navegador. Por favor, autorize pop-ups para este site.");
            } else if (error.code === 'auth/popup-closed-by-user') {
                window.location.replace('/');
            }
        });
}

document.addEventListener("DOMContentLoaded", () => {
    const btnNotificacao = document.getElementById("btnNotificacao");
    const dropdownNotificacoes = document.getElementById("dropdownNotificacoes");

    if (btnNotificacao && dropdownNotificacoes) {
        btnNotificacao.addEventListener("click", (event) => {
            event.stopPropagation();
            dropdownNotificacoes.classList.toggle("show");
        });
        document.addEventListener("click", (event) => {
            if (!dropdownNotificacoes.contains(event.target) && !btnNotificacao.contains(event.target)) {
                dropdownNotificacoes.classList.remove("show");
            }
        });
    }

    const btnMarcarLidas = document.querySelector(".btn-marcar-lidas");
    if (btnMarcarLidas) {
        btnMarcarLidas.addEventListener("click", async () => {
            const user = firebase.auth().currentUser;
            if (!user) return;

            const db = firebase.firestore();
            const querySnapshot = await db.collection('notificacoes')
                .where('para', '==', user.uid)
                .get();

            if (!querySnapshot.empty) {
                const batch = db.batch();
                querySnapshot.forEach((doc) => {
                    batch.delete(doc.ref);
                });
                await batch.commit();
            }
        });
    }

    firebase.auth().onAuthStateChanged((user) => {
        if (user) {
            iniciarRadarDeNotificacoes(user.uid);
        }
    });
});

function iniciarRadarDeNotificacoes(meuUid) {
    const db = firebase.firestore();
    const listaHtml = document.getElementById("listaNotificacoes");
    const badge = document.getElementById("badgeNotificacao");

    db.collection('notificacoes')
      .where('para', '==', meuUid)
      .orderBy('timestamp', 'desc')
      .limit(15)
      .onSnapshot((snapshot) => {
          let html = '';
          
          if (snapshot.empty) {
              html = '<div class="notificacao-item"><div class="notificacao-content"><p>Sem notificações.</p></div></div>';
              badge.style.display = 'none';
          } else {
              let totalNotificacoes = snapshot.size;
              
              snapshot.forEach((doc) => {
                  const notif = doc.data();
                  let tempoAtras = notif.timestamp ? notif.timestamp.toDate().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : "Agora";

                  html += `
                      <div class="notificacao-item">
                          <div class="notificacao-content">
                              <p><strong>${notif.nomeRemetente}</strong> curtiu o seu perfil!</p>
                              <span class="notificacao-time"><i class="fa-solid fa-heart" style="color: #ff3333; margin-right: 5px;"></i>${tempoAtras}</span>
                          </div>
                      </div>
                  `;
              });

              badge.innerText = totalNotificacoes > 9 ? '9+' : totalNotificacoes;
              badge.style.display = 'block';
          }
          listaHtml.innerHTML = html;
      });
}