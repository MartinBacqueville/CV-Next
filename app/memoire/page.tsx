export default function memoire() {
    return (
        <>
            <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black mb-8">
                <h1>Mon Mémoire</h1>

                <div className="mb-8">
                    <h2>Raisons pour lesquelles Next JS est éco-responsable : </h2>
                </div>
                
                <div className="mb-8">
                    <p>- Génère les pages HTML à l'avance, ce qui réduit la charge sur les serveurs</p>
                    <p>- Le contenu des pages peut être généré au défilement de la page, ce qui évite de télécharger inutilement du contenu</p>
                    <p>- Le code JavaScript est divisé en plusieurs fichiers, ce qui pemet de ne charger que le nécessaire</p>
                    <p>- Avec next/image, les images peuvent être redimensionnées et conferties en formats plus légers</p>
                    <p>- Avec next/font, les polices utilisées peuvent être stockées localement, cela permet de ne pas faire de requêtes à des services tiers</p>
                </div>

                <div className="mb-8">
                    <h2>Raisons pour lesquelles mon CV en Next JS est éco-responsable : </h2>
                </div>

                <div className="mb-8">
                    <p>- Mon CV est en thème sombre, ce qui consomme moins d'électricité pour les écrans</p>
                    <p>- Mon CV utilise un rendu coté serveur permettant de préparer les pages HTML avant l'affichage. Cela permet de réduire la charge sur les ordinateurs des utilisateurs.</p>
                    <p>- Mon CV peut mettre en cache les données pour les réutiliser, afin de ne pas avoir à effectuer plusieurs fois le même traitement.</p>
                    <p>- Mon CV charge plus efficacement avec NextJs, grâce aux outils d'optimisation</p>
                    <p>- Mon CV peut exécuter la partie logique coté serveur sans envoyer le JavaScript au navigateur. Cela réduit la quantité de code téléchargé par l'utilisateur</p>
                </div>
            </div>
        </>
    );
}