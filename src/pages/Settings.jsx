function Settings() {
  return (
    <section className="card">
      <h2>Configurações</h2>
      <p className="card__subtitle">
        Tela de configuração fictícia — pode ser usada para alternar idioma,
        preferências, tema padrão etc.
      </p>
      <p style={{ marginTop: "12px", fontSize: "0.9rem" }}>
        Em um cenário real, você poderia salvar preferências do usuário em um
        backend ou no localStorage.
      </p>
    </section>
  );
}

export default Settings;
