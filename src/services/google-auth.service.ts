export function loginWithGoogle() {
  const apiUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api"
  ).replace(/\/+$/, "");

  const googleUrl = `${apiUrl}/auth/google`;

  console.log("API URL:", apiUrl);
  console.log("Google URL:", googleUrl);

  window.location.href = googleUrl;
}
