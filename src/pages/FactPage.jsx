import { useParams } from "react-router-dom";

const factsData = [
  {
    id: "wand",
    title: "ჯადოსნური ჯოხი ✨",
    text: "ჰარის ჯოხი დამზადებულია ბზისგან (Holly) და შეიცავს ფენიქსის (ფოუქსის) ბუმბულს."
  },
  {
    id: "patronus",
    title: "პატრონუსი 🦌",
    text: "ჰარის პატრონუსი არის ირემი (Stag), ზუსტად ისეთივე, როგორიც მამამისის - ჯეიმს პოტერის პატრონუსი იყო."
  },
  {
    id: "scar",
    title: "ელვისებური ნაწიბური ⚡",
    text: "მისი ელვისებური ნაწიბური ვოლდემორტის მიერ ნასროლი მომაკვდინებელი წყევლის - 'ავადა კედავრას' შედეგია."
  }
];

const FactPage = () => {
  const { factId } = useParams();

  const fact = factsData.find((item) => item.id === factId);

  if (!fact) {
    return (
      <div style={{ textAlign: "center", color: "red", padding: "20px" }}>
        <h2>ფაქტი ვერ მოიძებნა!</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>{fact.title}</h1>
      <p style={{ fontSize: "18px", maxWidth: "500px", margin: "20px auto", lineHeight: "1.6" }}>
        {fact.text}
      </p>
      <h3 style={{ color: "gray", marginTop: "30px" }}>Dynamic Fact Route</h3>
    </div>
  );
};

export default FactPage;