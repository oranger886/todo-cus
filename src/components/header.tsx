import { Button } from "antd";
function Header() {
  return (
    <>
      <header className="bg-slate-200 p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Todo List</h1>
        <Button type="primary">Add Todo</Button>
      </header>
    </>
  );
}

export default Header;
