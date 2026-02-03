module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { name, phone, email, message } = req.body || {};

  if (!name || !phone || !email) {
    return res.status(400).json({ error: "필수 입력값이 누락되었습니다." });
  }

  if (!process.env.RESEND_API_KEY) {
    return res.status(500).json({ error: "RESEND_API_KEY가 설정되지 않았습니다." });
  }

  if (!process.env.CONTACT_EMAIL) {
    return res.status(500).json({ error: "CONTACT_EMAIL이 설정되지 않았습니다." });
  }

  const fromEmail = process.env.FROM_EMAIL || "onboarding@resend.dev";
  const subject = `문의하기: ${name}`;
  const text = [
    `이름: ${name}`,
    `전화번호: ${phone}`,
    `이메일: ${email}`,
    `문의 내용: ${message || "(없음)"}`,
  ].join("\n");

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: process.env.CONTACT_EMAIL,
        subject,
        text,
      }),
    });

    if (!resendRes.ok) {
      const errorBody = await resendRes.json().catch(() => ({}));
      return res.status(500).json({
        error: "메일 전송에 실패했습니다.",
        detail: errorBody?.message || "Resend API error",
      });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    return res.status(500).json({
      error: "메일 전송에 실패했습니다.",
      detail: error?.message || "Unknown error",
    });
  }
};
