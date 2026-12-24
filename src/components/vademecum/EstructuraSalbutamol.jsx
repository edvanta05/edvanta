/**
 * EstructuraSalbutamol.jsx — El esqueleto del salbutamol, con sus
 * tres grupos funcionales resaltables. 23-dic-2026. Los trazos son
 * los del diseño aprobado; `parte` dice cuál se resalta
 * (0 terc-butilo, 1 hidroxilo beta, 2 hidroximetilo).
 */
export default function EstructuraSalbutamol({ parte = 0 }) {
  return (
    <svg className="mol" viewBox="0 0 569 327" role="img" aria-label="Estructura química del salbutamol"><g className={`gl ${parte === 0 ? "on" : ""}`}><path d="M44.0 174.4L95.5 128.4"></path><path d="M95.5 128.4L146.9 82.5"></path><path d="M95.5 128.4L49.5 76.9"></path><path d="M95.5 128.4L141.4 179.9"></path><path d="M44.0 174.4h.1"></path><path d="M95.5 128.4h.1"></path><path d="M146.9 82.5h.1"></path><path d="M49.5 76.9h.1"></path><path d="M141.4 179.9h.1"></path></g><g className={`gl ${parte === 1 ? "on" : ""}`}><path d="M254.9 217.3L233.3 282.8"></path><path d="M254.9 217.3h.1"></path><path d="M233.3 282.8h.1"></path></g><g className={`gl ${parte === 2 ? "on" : ""}`}><path d="M433.2 58.1L500.8 44.0"></path><path d="M433.2 58.1h.1"></path><path d="M500.8 44.0h.1"></path></g><g className="bo"><path d="M44.0 174.4L95.5 128.4"></path><path d="M95.5 128.4L146.9 82.5"></path><path d="M95.5 128.4L49.5 76.9"></path><path d="M95.5 128.4L131.4 168.7"></path><path d="M156.1 176.8L209.0 165.8"></path><path d="M209.0 165.8L254.9 217.3"></path><path d="M254.9 217.3L238.0 268.6"></path><path d="M254.9 217.3L322.5 203.2"></path><path d="M322.5 203.2L368.4 254.7"></path><path d="M368.4 254.7L436.0 240.6"></path><path d="M372.7 245.6L428.5 234.0"></path><path d="M436.0 240.6L457.6 175.1"></path><path d="M457.6 175.1L510.5 164.1"></path><path d="M457.6 175.1L411.6 123.6"></path><path d="M447.6 175.9L409.7 133.4"></path><path d="M411.6 123.6L433.2 58.1"></path><path d="M433.2 58.1L486.1 47.1"></path><path d="M411.6 123.6L344.1 137.7"></path><path d="M344.1 137.7L322.5 203.2"></path><path d="M349.8 145.9L332.0 200.0"></path></g><text x="149.4" y="187.9" textAnchor="end">HN</text><text x="241.3" y="290.8" textAnchor="end">HO</text><text x="517.1" y="169.0" textAnchor="start">OH</text><text x="492.8" y="52.0" textAnchor="start">OH</text></svg>
  );
}
