interface IRecoveryParams {
  name: string;
  email: string;
  token: string;
  domain: string;
}

export const RecoveryPasswordTemplate = ({
  name,
  email,
  token,
  domain,
}: IRecoveryParams) => {
  return ` 
      <html>
      <body
        style="
          margin: 4px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
            Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
          max-width: 90%;
        "
      >
        <div id="encabezado" style="background-color: #3B82F6; padding: 8px 8px">
          <div
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
            "
          >
            <h1
              style="
                color: white;
                font-size: 28px;
                font-weight: 500;
                font-style: italic;
              "
            >
              Invoicing Wolf 
            </h1>
            <img
              src="https://res.cloudinary.com/img-cloud-alex/image/upload/v1688493485/lywa2yjztf4sbzjowc5w.png"
              style="height: 90px; width: 150px; object-fit: contain"
            />
          </div>
        </div>
        <div
          style="
            font-size: 17px;
            padding: 32px 32px;
            border: 1px solid #ccc;
            background-color: #fafafa;
          "
        >
          <p>Hola, ${name}:</p>
          <p>
            Hemos recibido una solicitud para restablecer tu contraseña de Invoicing Wolf
            , a través de tu dirección de correo electrónico
            <a href="">${email}</a>. <br />
            Da click al siguiente enlace para restablecer tu contraseña:
          </p>
          <br />
          <a href="${domain}/auth/recovery-account?tkn=${token}">
            ${domain}/auth/recovery-account?tkn=${token}
          </a>
          <br />
          <p>
            Si no has solicitado la recuperación de la cuenta, puede que alguien
            esté intentado acceder a tu cuenta de Invoicing Wolf.<br />
            No reenvíes este correo electrónico ni des el enlace a nadie. <br />
            <br />
            Atentamente: <br />
            El equipo de cuentas de Invoicing Wolf<br />
            <a href="">emails.wolf01@gmail.com</a>
          </p>
        </div>
      </body>
    </html>`;
};
