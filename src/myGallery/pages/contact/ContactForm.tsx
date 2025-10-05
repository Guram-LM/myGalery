import { useState } from "react";
import type { TFunction } from "i18next";
import { useNavigate } from "react-router-dom";

interface ContactFormProps {
  t: TFunction;
}

const ContactForm: React.FC<ContactFormProps> = ({ t }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate()
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    setFormData({ name: "", email: "", message: "" });
    navigate("/success");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg space-y-6">
      <h3 className="text-2xl font-semibold text-gray-800">{t("contact.form.sendMessage")}</h3>
      <input
        type="text"
        name="name"
        placeholder={t("contact.form.name")}
        value={formData.name}
        onChange={handleChange}
        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-400 outline-none"
        required
      />
      <input
        type="email"
        name="email"
        placeholder={t("contact.form.email")}
        value={formData.email}
        onChange={handleChange}
        className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-400 outline-none"
        required
      />
      <textarea
        name="message"
        placeholder={t("contact.form.message")}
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
        {t("contact.form.submit")}
      </button>
    </form>
  );
};

export default ContactForm;
