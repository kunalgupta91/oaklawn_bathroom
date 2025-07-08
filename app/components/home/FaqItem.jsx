
// FAQItem.jsx
import { ChevronDown, ChevronUp } from "lucide-react";

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border-b border-white/20 last:border-b-0">
      <div
        className="flex justify-between items-center py-6 cursor-pointer hover:bg-white/5 transition-colors duration-200"
        onClick={onToggle}
      >
        <h3 className="text-white text-xl font-medium pr-4 flex-1">{question}</h3>
        <div className="bg-white rounded-full p-2 flex-shrink-0 shadow-lg transition-transform duration-300">
          {isOpen ? (
            <ChevronUp className="text-gray-800 w-5 h-5" />
          ) : (
            <ChevronDown className="text-gray-800 w-5 h-5" />
          )}
        </div>
      </div>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'scale-y-100' : 'scale-y-0 h-0'
        }`}
      >
        <div className="pb-6 pr-12">
          <p className="text-white/70 text-lg leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default FAQItem;