const getHtml = (link: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <title>Подтвердите ваш email — DriveStore</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5; color: #333333;">
  <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; margin: 20px auto;">
    <!-- Header -->
    <tr>
      <td bgcolor="#e53935" align="center" style="padding: 30px 20px; color: #ffffff; font-size: 24px; font-weight: bold;">
        🚗 DriveStore
      </td>
    </tr>

    <!-- Content -->
    <tr>
      <td style="padding: 30px 30px 20px 30px; font-size: 16px; line-height: 1.5;">
        <h2 style="margin-top: 0; color: #222222;">Почти готово!</h2>
        <p>Вы зарегистрировались на <strong>DriveStore</strong> — платформе, где тысячи автомобилей ждут своих новых владельцев.</p>
        <p>Чтобы завершить регистрацию и получить полный доступ, подтвердите ваш email:</p>

        <!-- Button -->
        <table cellspacing="0" cellpadding="0" style="margin: 20px 0;">
          <tr>
            <td align="center" bgcolor="#e53935" style="border-radius: 6px;">
              <a href="${link}" target="_blank" style="display: inline-block; padding: 12px 28px; color: #ffffff; text-decoration: none; font-weight: bold; font-size: 16px;">Подтвердить email</a>
            </td>
          </tr>
        </table>

        <p style="font-size: 14px; color: #666666;">
          Если кнопка не работает, скопируйте ссылку в адресную строку:<br>
          <a href="${link}" style="color: #e53935; word-break: break-all;">${link}</a>
        </p>

        <p>После подтверждения вы сможете:</p>
        <ul style="padding-left: 20px; margin: 10px 0;">
          <li>Публиковать объявления о продаже авто</li>
          <li>Сохранять избранные предложения</li>
          <li>Получать уведомления о новых поступлениях</li>
          <li>Напрямую связываться с продавцами</li>
        </ul>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td align="center" style="padding: 20px; font-size: 13px; color: #999999; background-color: #f9f9f9; border-top: 1px solid #eeeeee;">
        © 2025 DriveStore. Быстро. Надёжно. Без посредников.
      </td>
    </tr>
  </table>
</body>
</html>
`;

export default getHtml;
