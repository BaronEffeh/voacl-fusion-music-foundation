import React, { useState } from 'react';
import {
  Box,
  Typography,
  Collapse,
  Divider,
  ButtonBase,
} from '@mui/material';
import { motion } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

const faqs = [
  {
    question: 'Who can participate in the Choral Challenge?',
    answer: 'Any registered secondary school in Nigeria can participate by registering their Junior or Senior Secondary school choir through the official form.',
  },
  {
    question: 'How many students are allowed in a choir?',
    answer: 'A maximum of 25 students are allowed in each choir.',
  },
  {
    question: 'Why is the Choral Workshop a necessity?',
    answer: 'It provides vital orientation and rules clarification before the event.',
  },
  {
    question: 'Can choirs perform with instruments?',
    answer: 'Yes, but instruments must not overpower the vocals.',
  },
  {
    question: 'Can a school register more than one choir?',
    answer: 'Yes, as long as each choir meets the eligibility criteria.',
  },
  {
    question: 'Is there a registration fee?',
    answer: 'Yes, a registration fee is required to complete enrollment.',
  },
  {
    question: 'Are travels and accommodations provided?',
    answer: 'No, schools are responsible for their travel and lodging arrangements.',
  },
  {
    question: 'What genre of music are allowed?',
    answer: 'Classical, Gospel, Afrobeat, and Choral arrangements are permitted.',
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // Two independent columns of 4 (stacked in one column on small screens)
  const leftColumn = faqs.slice(0, 4);
  const rightColumn = faqs.slice(4);

  const renderFaqItems = (items, offset = 0) =>
    items.map((item, i) => {
      const index = i + offset;
      const isOpen = openIndex === index;

      return (
        <motion.div
          key={item.question}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          viewport={{ once: true }}
        >
          <Box>
            <ButtonBase
              onClick={() => handleToggle(index)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${index}`}
              sx={{
                display: 'flex',
                width: '100%',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                textAlign: 'left',
                py: 1.5,
                gap: 2,
              }}
            >
              <Typography
                component="span"
                fontWeight={500}
                sx={{ flex: 1, minWidth: 0, fontSize: { xs: '0.95rem', md: '1rem' } }}
              >
                {item.question}
              </Typography>

              <Box
                component="span"
                sx={{
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: '#581845',
                  color: '#fff',
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  mt: '2px',
                }}
              >
                {isOpen ? <RemoveIcon fontSize="small" /> : <AddIcon fontSize="small" />}
              </Box>
            </ButtonBase>

            <Collapse in={isOpen} timeout="auto" unmountOnExit>
              <Typography
                id={`faq-answer-${index}`}
                fontSize="0.9rem"
                color="text.secondary"
                sx={{ pl: 0.5, pb: 1.5, lineHeight: 1.7 }}
              >
                {item.answer}
              </Typography>
            </Collapse>

            <Divider />
          </Box>
        </motion.div>
      );
    });

  return (
    <Box
      component="section"
      sx={{ py: { xs: 6, md: 10 }, px: { xs: 2, sm: 3 } }}
    >
      <Typography
        variant="h5"
        fontWeight="bold"
        textAlign="center"
        gutterBottom
        sx={{ fontSize: { xs: '1.35rem', md: '1.5rem' } }}
      >
        FAQs
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
          columnGap: { md: 6 },
          alignItems: 'start',
          maxWidth: 900,
          mx: 'auto',
          mt: { xs: 3, md: 4 },
        }}
      >
        <Box>{renderFaqItems(leftColumn, 0)}</Box>
        <Box>{renderFaqItems(rightColumn, 4)}</Box>
      </Box>
    </Box>
  );
};

export default FaqSection;

