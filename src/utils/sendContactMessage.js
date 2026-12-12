// заглушка реальной отправки сообщения 
export async function sendContactMessage(data) {
  console.log('Contact message (stub):', data);
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { ok: true };
}