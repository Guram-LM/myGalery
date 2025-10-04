import { Link } from "react-router-dom"


const AboutContent = () => {
  return (
    <div className="relative z-10 max-w-3xl text-center bg-white/10 backdrop-blur-lg p-10 rounded-2xl shadow-2xl text-white">
      <h1 className="text-5xl font-bold mb-6">ჩვენ შესახებ</h1>
      <p className="text-lg text-gray-200 leading-relaxed mb-6">
        ეს აპლიკაცია შეიქმნა Unsplash API-ის გამოყენებით.  
        მისი მიზანია მარტივად და სწრაფად მოძებნოთ მაღალი ხარისხის სურათები.  
        აქ შეგიძლია იპოვო შთაგონება დიზაინისთვის, ბლოგისთვის ან უბრალოდ ყოველდღიური გამოყენებისთვის.  
      </p>
      <p className="text-lg text-gray-200 leading-relaxed mb-6">
        ჩვენ გვჯერა, რომ სილამაზე ყველასთვის ხელმისაწვდომი უნდა იყოს.  
        სწორედ ამიტომ, Unsplash-ის ღია პლატფორმა გაძლევს უსასრულო შესაძლებლობებს.
      </p>
      <Link
        to="/"
        target="_blank"
        className="inline-block mt-6 px-8 py-3 bg-teal-500 hover:bg-teal-600 rounded-full font-semibold shadow-lg transition"
      >
        ეწვიე ჩვენს ფოტო გალერეას
      </Link>
    </div>
  )
}

export default AboutContent