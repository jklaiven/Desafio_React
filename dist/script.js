let { Form, Table, Button } = ReactBootstrap;
// Documentação do Bootstrap utilizado: https://react-bootstrap.github.io/

const { useState } = React;

function App() {
  let itensTabela = [
  {
    id: 1,
    dataCadastro: "2020-12-01",
    valor: 34.5,
    telefone: "27998874625",
    permiteEdicao: false },

  {
    id: 2,
    dataCadastro: "2020-12-04",
    valor: 31.56,
    telefone: "27998534625",
    permiteEdicao: true },

  {
    id: 3,
    dataCadastro: "2021-01-23",
    valor: 124.1,
    telefone: "32998544641",
    permiteEdicao: true },

  {
    id: 4,
    dataCadastro: "2021-04-18",
    valor: 242.99,
    telefone: "2733199546",
    permiteEdicao: true }];



  const [showForm, setShowForm] = useState(false);
  const [valueID, setValueID] = useState("");
  const [valueDataCadastro, setValueDataCadastro] = useState("");
  const [valueTelefone, setValueTelefone] = useState("");
  const [valueValor, setValueValor] = useState("");

  const formatarData = (data) => {
    let [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
  };

  const formatarValor = (valor) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const formatarTelefone = (tel) =>
    `(${tel.slice(0, 2)}) ${tel.slice(2, 7)}-${tel.slice(7)}`;

  const salvarAlteracoes = () => {
    setDados((prev) =>
      prev.map((d) =>
        d.id === valueID
          ? { ...d, valor: parseFloat(valueValor), telefone: valueTelefone }
          : d
      )
    );
    setShowForm(false);
  };

  return /*#__PURE__*/(
    React.createElement(React.Fragment, null, /*#__PURE__*/
    React.createElement(Form, { className: !showForm && "hidden", style: { marginBottom: "25px" } }, /*#__PURE__*/
    React.createElement("h4", null, "Editando Registro"), /*#__PURE__*/
    React.createElement("div", { className: "row mb-2" }, /*#__PURE__*/
    React.createElement("div", { className: "col-sm-2" }, /*#__PURE__*/
    React.createElement(Form.Group, null, /*#__PURE__*/
    React.createElement(Form.Label, null, "ID"), /*#__PURE__*/
    React.createElement(Form.Control, { type: "text", value: valueID, readOnly: true }))), /*#__PURE__*/


    React.createElement("div", { className: "col-sm-3" }, /*#__PURE__*/
    React.createElement(Form.Group, null, /*#__PURE__*/
    React.createElement(Form.Label, null, "Data de Cadastro"), /*#__PURE__*/
    React.createElement(Form.Control, { type: "text", value: valueDataCadastro, readOnly: true }))), /*#__PURE__*/


    React.createElement("div", { className: "col-sm-2" }, /*#__PURE__*/
    React.createElement(Form.Group, null, /*#__PURE__*/
    React.createElement(Form.Label, null, "Valor (R$)"), /*#__PURE__*/
    React.createElement(Form.Control, {
      type: "text",
      onChange: e => {
        e.preventDefault();
        setValueValor(e.target.value);
      },
      value: valueValor }))), /*#__PURE__*/



    React.createElement("div", { className: "col-sm-3" }, /*#__PURE__*/
    React.createElement(Form.Group, null, /*#__PURE__*/
    React.createElement(Form.Label, null, "Telefone"), /*#__PURE__*/
    React.createElement(Form.Control, {
      type: "text",
      onChange: e => {
        e.preventDefault();
        setValueTelefone(e.target.value);
      },
      value: valueTelefone }))), /*#__PURE__*/



    React.createElement("div", { className: "col-sm-2" }, /*#__PURE__*/
    React.createElement(Button, { variant: "success" }, "Alterar")))), /*#__PURE__*/



    React.createElement(Table, { striped: true, bordered: true, hover: true }, /*#__PURE__*/
    React.createElement("thead", null, /*#__PURE__*/
    React.createElement("tr", null, /*#__PURE__*/
    React.createElement("th", null, "ID"), /*#__PURE__*/
    React.createElement("th", null, "Data de Cadastro"), /*#__PURE__*/
    React.createElement("th", null, "Valor (R$)"), /*#__PURE__*/
    React.createElement("th", null, "Telefone"))), /*#__PURE__*/


    React.createElement("tbody", null,
    itensTabela.map((item, index) => {
      return /*#__PURE__*/(
        React.createElement("tr", { key: item.id }, /*#__PURE__*/
        React.createElement("td", null, item.id), /*#__PURE__*/
        React.createElement("td", null, item.dataCadastro), /*#__PURE__*/
        React.createElement("td", null, item.valor), /*#__PURE__*/
        React.createElement("td", null, item.telefone)));


    })))));




}

ReactDOM.render( /*#__PURE__*/React.createElement(App, null), document.getElementById("app"));