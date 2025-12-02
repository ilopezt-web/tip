import { Button } from 'primereact/button';
import { Avatar } from 'primereact/avatar';

const Navbar = ({ onToggleSidebar }) => {
  return (
    <div
      className="flex align-items-center justify-content-between px-4 py-2 surface-0 h-4rem w-full z-2 relative"
      style={{ borderBottom: '1px solid #e5e7eb' }}
    >
      <div className="flex align-items-center gap-3">
        <Button
          icon="pi pi-bars"
          text
          rounded
          className="text-700 hover:surface-100 w-3rem h-3rem focus:shadow-none"
          onClick={onToggleSidebar}
        />
      </div>

      <div className="flex align-items-center gap-2">
        <Avatar
          icon="pi pi-user"
          shape="circle"
          className="surface-100 text-700 cursor-pointer"
        />
      </div>
    </div>
  );
};

export default Navbar;
