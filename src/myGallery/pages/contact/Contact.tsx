import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faInstagram, faTwitter, faLinkedin } from '@fortawesome/free-brands-svg-icons';


const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    alert("შეტყობინება გაიგზავნა!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center px-4">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 p-8 rounded-2xl bg-white/10 backdrop-blur-lg shadow-2xl">
        
        
        <div className="text-white space-y-6">
          <h2 className="text-4xl font-bold">დაგვიკავშირდით</h2>
          <p className="text-gray-300">
            თუ გაქვს შეკითხვა ან გინდა თანამშრომლობა, მოგვწერე ან დაგვიკავშირდით ქვემო მითითებულ პლათფორმებზე 
          </p>
          
          <div className="space-y-4">
            <p className="flex items-center gap-3">
                <FontAwesomeIcon icon={faEnvelope}/>
              <span className="text-teal-400 text-xl"></span> info@example.com
            </p>
            <p className="flex items-center gap-3">
                <FontAwesomeIcon icon={faPhone}/>
              <span className="text-teal-400 text-xl"></span> +995 555 123 456
            </p>
            <p className="flex items-center gap-3">
                <FontAwesomeIcon icon={faMapMarkerAlt}/>
              <span className="text-teal-400 text-xl"></span> თბილისი აღმაშენებლის ხეივანი
            </p>
          </div>

          
            <div className="flex gap-4 pt-4">
                <a href="#" className="p-3 rounded-full bg-white/10 hover:bg-blue-100 transition">
                    <FontAwesomeIcon icon={faFacebook} className="text-blue-600 w-6 h-6" />
                </a>
                <a href="#" className="p-3 rounded-full bg-white/10 hover:bg-pink-100 transition">
                    <FontAwesomeIcon icon={faInstagram} className="text-pink-500 w-6 h-6" />
                </a>
                <a href="#" className="p-3 rounded-full bg-white/10 hover:bg-blue-100 transition">
                    <FontAwesomeIcon icon={faTwitter} className="text-blue-400 w-6 h-6" />
                </a>
                <a href="#" className="p-3 rounded-full bg-white/10 hover:bg-blue-200 transition">
                    <FontAwesomeIcon icon={faLinkedin} className="text-blue-700 w-6 h-6" />
                </a>
            </div>
        </div>

        
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg space-y-6">
          <h3 className="text-2xl font-semibold text-gray-800">გაგზავნე შეტყობინება</h3>
          <input
            type="text"
            name="name"
            placeholder="სახელი"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-400 outline-none"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="ელ-ფოსტა"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-400 outline-none"
            required
          />
          <textarea
            name="message"
            placeholder="შეტყობინება"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-400 outline-none"
            required
          ></textarea>
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-teal-500 hover:bg-teal-600 text-white font-semibold transition"
          >
            გაგზავნა
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact