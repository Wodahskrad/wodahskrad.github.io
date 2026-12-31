/* Bascule clair/sombre et menu mobile. Aucun texte du site n'est ici. */
{
  const racine = document.documentElement;
  const boutonTheme = document.getElementById('theme');
  const systeme = matchMedia('(prefers-color-scheme: dark)');

  const appliquer = (theme) => {
    racine.dataset.theme = theme;
    boutonTheme.textContent = theme === 'dark' ? 'Mode clair' : 'Mode sombre';
  };

  const choixEnregistre = () => {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  };

  appliquer(racine.dataset.theme);

  boutonTheme.addEventListener('click', () => {
    const theme = racine.dataset.theme === 'dark' ? 'light' : 'dark';
    appliquer(theme);
    try { localStorage.setItem('theme', theme); } catch (e) { /* stockage indisponible */ }
  });

  /* Suit l'appareil tant que le visiteur n'a rien choisi. */
  systeme.addEventListener('change', (e) => {
    if (!choixEnregistre()) appliquer(e.matches ? 'dark' : 'light');
  });

  const boutonMenu = document.getElementById('menu-bouton');
  const menu = document.getElementById('menu');

  const ouvrir = (etat) => {
    menu.classList.toggle('ouvert', etat);
    boutonMenu.setAttribute('aria-expanded', String(etat));
  };

  boutonMenu.addEventListener('click', () => ouvrir(!menu.classList.contains('ouvert')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) ouvrir(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('ouvert')) {
      ouvrir(false);
      boutonMenu.focus();
    }
  });
}
