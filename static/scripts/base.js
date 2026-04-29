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

window.onload = function() {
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

            console.log("Login bem-sucedido:", user.email);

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
            }).then(response => response.json())
            .then(data => {
                if (data.status === "sucesso") {
                    window.location.reload();
                } else {
                    alert("Erro ao logar: " + data.mensagem);
                }
            });
        })
        .catch((error) => {
            console.error("Erro no login:", error.code, error.message);
            if (error.code === 'auth/popup-blocked') {
                alert("O pop-up de login foi bloqueado pelo navegador. Por favor, autorize pop-ups para este site.");
            }
        });
}