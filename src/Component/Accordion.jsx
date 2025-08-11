import { useState } from 'react';
import { FaChevronDown, FaChevronLeft } from 'react-icons/fa';

const AccordionItem = ({ Question, Answer, index }) => {
  const [isOpen, setIsOpen] = useState(null);

  return (
    <>
      <div className="accordion-item">
        <div className="accordion-question" onClick={() => setIsOpen(!isOpen)}>
          <h2>{Question}</h2>
          <p>{isOpen ? <FaChevronDown /> : <FaChevronLeft />}</p>
        </div>
        {isOpen && (
          <div>
            <p>{Answer}</p>
            <a href="#">Get In Touch</a>
          </div>
        )}
      </div>
    </>
  );
};

const Accordion = () => {
  const items = [
    {
      Question: 'What is the pricing model?',
      Answer: 'We offer subscribtion models to cater to your needs',
    },
    {
      Question: 'How do you handle data security and privacy?',
      Answer: 'We offer subscribtion models to cater to your needs',
    },
    {
      Question:
        'Are you part of a bank, insurer or other finamcial services company?',
      Answer: 'We offer subscribtion models to cater to your needs',
    },
    {
      Question:
        'Would Equip work for a company with a very diverse employee bese?',
      Answer: 'We offer subscribtion models to cater to your needs',
    },
    {
      Question: 'Is Equip also available in Dutch language?',
      Answer: 'We offer subscribtion models to cater to your needs',
    },
  ];
  return (
    <div className="accordion">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          Question={item.Question}
          Answer={item.Answer}
        />
      ))}
    </div>
  );
};

export default Accordion;
