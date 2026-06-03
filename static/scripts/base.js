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