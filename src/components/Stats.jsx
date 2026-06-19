const Stats = ({ items }) => {
  const packedItems = items.filter((item) => item.packed);

  if (items.length === packedItems.length && items.length !== 0)
    return (
      <footer className="stats">
        <em>You got everything! Ready to go 🛫</em>
      </footer>
    );

  return (
    <footer className="stats">
      <em>
        💼You have {items.length} items on your list, and you already packed{" "}
        {packedItems.length} (
        {items.length === 0
          ? 0
          : ((packedItems.length / items.length) * 100).toFixed(0)}
        )%
      </em>
    </footer>
  );
};

export default Stats;
