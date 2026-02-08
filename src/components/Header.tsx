import './Header.css'

interface HeaderProps {
  title: string;
  description: string;
}
const Header = ({ title, description }: HeaderProps) => {
  return (
    <header>
      <h1 className="title_class">{title}</h1>
      <p className="description_class">{description}</p>
    </header>
  );
};

export default Header;
