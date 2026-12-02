// Site-wide settings. Nothing here is secret; every value is public by design.
export const config = {
  // Fill these in after enabling GitHub Discussions on the repo and installing the giscus app.
  // Get the values from https://giscus.app (they are public identifiers, not secrets).
  giscus: {
    repo: '',        // e.g. 'owner/repo'
    repoId: '',
    category: 'Comments',
    categoryId: '',
  },
  // Contact form via Web3Forms (free, no card). The access key is public by design;
  // it only lets visitors send mail to the inbox you registered. Leave empty to hide the form.
  web3formsKey: '',
  // Public repo for the "Contact via GitHub Discussions" fallback (optional).
  repoUrl: '',
};
