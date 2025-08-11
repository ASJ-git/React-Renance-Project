import { FaCheck, FaTimes } from 'react-icons/fa';

const TableContext = ({ text = 'Text' }) => {
  return (
    <>
      <div className="TableContent">
        <FaTimes />
        <p> {text}</p>
      </div>
    </>
  );
};
const TableRow = ({ first, last }) => {
  return (
    <tbody>
      <tr>
        <td>{first}</td>
        <td>
          <FaCheck style={{ color: 'blue' }} />
        </td>
        <td>
          {last ? (
            <TableContext text={last} />
          ) : (
            <FaCheck style={{ color: 'blue' }} />
          )}
        </td>
      </tr>
    </tbody>
  );
};
const PriceTable = () => {
  return (
    <div className="PriceTable">
      <table>
        <thead>
          <tr>
            <th> </th>
            <th>Renance</th>
            <th> </th>
          </tr>
        </thead>
        <TableRow
          first="Financial planning"
          last="Only focussed on budget and debts "
        />
        <TableRow first="Budget coaching" />
        <TableRow
          first="Financial education"
          last="Limited to budget management"
        />
        <TableRow
          first=" Prevention  "
          last="Typically used when it is too late"
        />
        <TableRow
          first=" Online platform"
          last="Traditional communication methods"
        />
        <TableRow
          first="Low treshhold to use "
          last="High barrier to plan a meeting"
        />
        <TableRow
          first="Ongoing support for employee "
          last="one-off support"
        />
      </table>
    </div>
  );
};
export default PriceTable;
