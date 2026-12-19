import NavLinkItem from "./NavLinkItem";

export default function MenuOverlay({ menuItems }) {
  return (
    <ul className="flex flex-col items-center py-4 md:hidden">
      {menuItems.map((item) => (
        <NavLinkItem url={item.url} title={item.title} key={item.url} />
      ))}
    </ul>
  );
}
