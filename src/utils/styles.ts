import { CSSProperties } from 'react';

export const cardContentStyle: CSSProperties = {
  width: '1242px',
  height: '1660px',
  backgroundColor: '#1d1d1d',
  padding: '80px 80px 28px 80px',
  color: '#e7d9b5',
  fontFamily: 'sans-serif',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  overflow: 'hidden',
};

export const markdownContentStyle: CSSProperties = {
  fontSize: '42px',
  lineHeight: '1.9',
  fontWeight: 310,
  textAlign: 'left',
  letterSpacing: '0.05em',
  width: '100%',
};

export const markdownComponentsStyle = {
  h1: { fontSize: '1.5em', fontWeight: 'bold', marginBottom: '1em', lineHeight: '1.4' },
  h2: { fontSize: '1.3em', fontWeight: 'bold', marginTop: '1.2em', marginBottom: '0.8em', lineHeight: '1.4' },
  h3: { fontSize: '1.1em', fontWeight: 'bold', marginTop: '1em', marginBottom: '0.6em', lineHeight: '1.4' },
  p: { marginBottom: '1.2em' },
  ul: { paddingLeft: '1.5em', marginBottom: '1.2em', listStyleType: 'disc' },
  ol: { paddingLeft: '1.5em', marginBottom: '1.2em', listStyleType: 'decimal' },
  li: { marginBottom: '0.6em' },
  blockquote: { 
    borderLeft: '4px solid #e7d9b5', 
    paddingLeft: '1em', 
    marginLeft: 0,
    marginRight: 0,
    fontStyle: 'italic',
    opacity: 0.9
  },
};
