// Public HealXYZ play and academy do not import the disabled wallet client.
if (!process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID?.trim()) {
  console.info("HealXYZ guest mode: Thirdweb client ID is not needed for the public build.");
}
