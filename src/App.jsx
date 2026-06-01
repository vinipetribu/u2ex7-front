import { useEffect, useState } from "react";
import {
  createPaymentMethod,
  deletePaymentMethod,
  getPaymentMethodById,
  listPaymentMethods,
  updatePaymentMethod,
} from "./services/paymentMethods";

const EMPTY_FORM = {
  nome: "",
  valorMaximo: "",
  tipo: "ELETRONICO",
};

const TYPE_LABEL = {
  ELETRONICO: "Eletrônico",
  FISICO: "Físico",
};

const SCREEN = {
  LIST: "LIST",
  VIEW: "VIEW",
  CREATE: "CREATE",
  EDIT: "EDIT",
};

function formatCurrency(value) {
  const amount = Number(value ?? 0);

  return Number.isNaN(amount)
    ? "-"
    : amount.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
}

function ActionButton({ label, onClick, kind = "ghost", type = "button" }) {
  return (
    <button type={type} className={`button ${kind}`} onClick={onClick}>
      {label}
    </button>
  );
}

function IconButton({ title, onClick, children, tone = "neutral" }) {
  return (
    <button
      type="button"
      className={`icon-button ${tone}`}
      onClick={onClick}
      title={title}
      aria-label={title}
    >
      {children}
    </button>
  );
}

function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function ReadOnlyScreen({ title, paymentMethod, onBack }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Consulta por registro</p>
          <h2>{title}</h2>
        </div>
      </div>

      <div className="form-grid">
        <Field label="Nome">
          <input value={paymentMethod.nome ?? ""} readOnly />
        </Field>

        <Field label="Valor máximo">
          <input value={formatCurrency(paymentMethod.valorMaximo)} readOnly />
        </Field>

        <Field label="Tipo">
          <input value={TYPE_LABEL[paymentMethod.tipo] ?? paymentMethod.tipo} readOnly />
        </Field>
      </div>

      <div className="footer-actions">
        <ActionButton label="Voltar" onClick={onBack} />
      </div>
    </section>
  );
}

function FormScreen({
  mode,
  values,
  onChange,
  onReset,
  onSubmit,
  onBack,
  submitting,
}) {
  const isEdit = mode === SCREEN.EDIT;

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">{isEdit ? "Alteração" : "Inclusão"}</p>
          <h2>{isEdit ? "Alterar meio de pagamento" : "Incluir meio de pagamento"}</h2>
        </div>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <div className="form-grid">
          <Field label="Nome">
            <input
              name="nome"
              value={values.nome}
              onChange={onChange}
              placeholder="Ex.: Cartão corporativo"
              required
            />
          </Field>

          <Field label="Valor máximo">
            <input
              name="valorMaximo"
              type="number"
              min="0"
              step="0.01"
              value={values.valorMaximo}
              onChange={onChange}
              placeholder="0,00"
              required
            />
          </Field>

          <Field label="Tipo">
            <select name="tipo" value={values.tipo} onChange={onChange}>
              <option value="ELETRONICO">Eletrônico</option>
              <option value="FISICO">Físico</option>
            </select>
          </Field>
        </div>

        <div className="footer-actions">
          <ActionButton label="Limpar" onClick={onReset} />
          <ActionButton
            type="submit"
            kind="primary"
            label={submitting ? "Salvando..." : isEdit ? "Alterar" : "Incluir"}
          />
          <ActionButton label="Voltar" onClick={onBack} />
        </div>
      </form>
    </section>
  );
}

export default function App() {
  const [screen, setScreen] = useState(SCREEN.LIST);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  async function loadPaymentMethods() {
    setLoading(true);
    setError("");

    try {
      const data = await listPaymentMethods();
      setPaymentMethods(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPaymentMethods();
  }, []);

  function goToList(message = "") {
    setScreen(SCREEN.LIST);
    setSelectedId(null);
    setSelectedPaymentMethod(null);
    setFormValues(EMPTY_FORM);
    setSubmitting(false);
    if (message) {
      setFeedback(message);
    }
  }

  async function openRecord(id, nextScreen) {
    setLoading(true);
    setError("");
    setFeedback("");

    try {
      const data = await getPaymentMethodById(id);
      setSelectedId(id);
      setSelectedPaymentMethod(data);
      setFormValues({
        nome: data.nome ?? "",
        valorMaximo: String(data.valorMaximo ?? ""),
        tipo: data.tipo ?? "ELETRONICO",
      });
      setScreen(nextScreen);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Deseja realmente excluir este meio de pagamento?"
    );

    if (!confirmed) {
      return;
    }

    setLoading(true);
    setError("");
    setFeedback("");

    try {
      await deletePaymentMethod(id);
      await loadPaymentMethods();
      setFeedback("Meio de pagamento excluído com sucesso.");
    } catch (requestError) {
      setError(requestError.message);
      setLoading(false);
    }
  }

  function handleFormChange(event) {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
  }

  function resetForm() {
    if (screen === SCREEN.EDIT && selectedPaymentMethod) {
      setFormValues({
        nome: selectedPaymentMethod.nome ?? "",
        valorMaximo: String(selectedPaymentMethod.valorMaximo ?? ""),
        tipo: selectedPaymentMethod.tipo ?? "ELETRONICO",
      });
      return;
    }

    setFormValues(EMPTY_FORM);
  }

  function buildPayload() {
    return {
      nome: formValues.nome.trim(),
      valorMaximo: Number(formValues.valorMaximo),
      tipo: formValues.tipo,
    };
  }

  async function handleCreate() {
    setSubmitting(true);
    setError("");
    setFeedback("");

    try {
      await createPaymentMethod(buildPayload());
      await loadPaymentMethods();
      goToList("Meio de pagamento incluído com sucesso.");
    } catch (requestError) {
      setError(requestError.message);
      setSubmitting(false);
    }
  }

  async function handleUpdate() {
    setSubmitting(true);
    setError("");
    setFeedback("");

    try {
      await updatePaymentMethod(selectedId, buildPayload());
      await loadPaymentMethods();
      goToList("Meio de pagamento alterado com sucesso.");
    } catch (requestError) {
      setError(requestError.message);
      setSubmitting(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="hero-card">
        <p className="eyebrow">React + REST</p>
        <h1>CRUD de Meio de Pagamento</h1>
        <p className="hero-copy">
          Interface para consulta, inclusão, alteração e exclusão de meios de
          pagamento consumindo endpoints REST do backend.
        </p>

        {error ? <div className="alert error">{error}</div> : null}
        {feedback ? <div className="alert success">{feedback}</div> : null}

        {screen === SCREEN.LIST ? (
          <section className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Consulta geral</p>
                <h2>Todos os meios de pagamento</h2>
              </div>

              <ActionButton
                kind="primary"
                label="Atualizar lista"
                onClick={loadPaymentMethods}
              />
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Valor máximo</th>
                    <th>Tipo</th>
                    <th>Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="4" className="empty-state">
                        Carregando registros...
                      </td>
                    </tr>
                  ) : paymentMethods.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="empty-state">
                        Nenhum meio de pagamento encontrado.
                      </td>
                    </tr>
                  ) : (
                    paymentMethods.map((paymentMethod) => (
                      <tr key={paymentMethod.id}>
                        <td>{paymentMethod.nome}</td>
                        <td>{formatCurrency(paymentMethod.valorMaximo)}</td>
                        <td>{TYPE_LABEL[paymentMethod.tipo] ?? paymentMethod.tipo}</td>
                        <td>
                          <div className="icon-actions">
                            <IconButton
                              title="Consultar"
                              onClick={() => openRecord(paymentMethod.id, SCREEN.VIEW)}
                            >
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 5c-5.6 0-9.5 5.5-9.7 5.8a1.1 1.1 0 0 0 0 1.1C2.5 12.1 6.4 17.6 12 17.6s9.5-5.5 9.7-5.8a1.1 1.1 0 0 0 0-1.1C21.5 10.5 17.6 5 12 5Zm0 10a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9Zm0-2.2a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z" />
                              </svg>
                            </IconButton>

                            <IconButton
                              title="Excluir"
                              tone="danger"
                              onClick={() => handleDelete(paymentMethod.id)}
                            >
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M9 3.8h6l.7 1.4H20v2.2H4V5.2h4.3L9 3.8Zm-2 5.1h10l-.7 10.1a2 2 0 0 1-2 1.8H9.7a2 2 0 0 1-2-1.8L7 8.9Zm2.5 2v7.2h2.1v-7.2H9.5Zm4 0v7.2h2.1v-7.2h-2.1Z" />
                              </svg>
                            </IconButton>

                            <IconButton
                              title="Alterar"
                              tone="accent"
                              onClick={() => openRecord(paymentMethod.id, SCREEN.EDIT)}
                            >
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="m17.7 3.8 2.5 2.5a1.8 1.8 0 0 1 0 2.6L9.3 19.8l-4.5.8.8-4.5L16.4 3.8a1.8 1.8 0 0 1 2.6 0ZM7 16.9l-.3 1.5 1.5-.3 9.7-9.7-1.2-1.2L7 16.9Z" />
                              </svg>
                            </IconButton>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="footer-actions">
              <ActionButton
                kind="primary"
                label="Incluir"
                onClick={() => {
                  setFeedback("");
                  setError("");
                  setFormValues(EMPTY_FORM);
                  setScreen(SCREEN.CREATE);
                }}
              />
            </div>
          </section>
        ) : null}

        {screen === SCREEN.VIEW && selectedPaymentMethod ? (
          <ReadOnlyScreen
            title="Detalhes do meio de pagamento"
            paymentMethod={selectedPaymentMethod}
            onBack={() => goToList()}
          />
        ) : null}

        {screen === SCREEN.CREATE ? (
          <FormScreen
            mode={SCREEN.CREATE}
            values={formValues}
            onChange={handleFormChange}
            onReset={resetForm}
            onSubmit={handleCreate}
            onBack={() => goToList()}
            submitting={submitting}
          />
        ) : null}

        {screen === SCREEN.EDIT && selectedPaymentMethod ? (
          <FormScreen
            mode={SCREEN.EDIT}
            values={formValues}
            onChange={handleFormChange}
            onReset={resetForm}
            onSubmit={handleUpdate}
            onBack={() => goToList()}
            submitting={submitting}
          />
        ) : null}
      </section>
    </main>
  );
}
