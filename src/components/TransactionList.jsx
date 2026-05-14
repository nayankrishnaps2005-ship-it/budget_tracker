function TransactionList({
  transactions,
  deleteTransaction,
}) {

  return (

    <div>

      <h2>Transactions</h2>

      {
        transactions.length === 0 ? (

          <p>No Transactions Yet</p>

        ) : (

          transactions.map((item) => (

            <div
              key={item.id}
            >

              <h3>{item.title}</h3>

              <p>
                Rs {item.amount}
              </p>

              <p>
                {item.type}
              </p>

              <button
                onClick={() =>
                  deleteTransaction(item.id)
                }
              >
                Delete
              </button>

            </div>

          ))
        )
      }

    </div>
  );
}

export default TransactionList;