import { Loader2, Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TodoCard } from './TodoCard';

export function MenuSection({
  loading,
  onAddDish,
  onEditDish,
  onInfoDish,
  onQueryChange,
  onRemoveDish,
  onSearch,
  onToggleDish,
  pageNumber,
  query,
  setPageNumber,
  todos,
}) {
  return (
    <section className="mx-auto max-w-[1180px] pb-20 max-md:px-5" id="menu">
      <div className="flex items-center justify-between gap-6 max-md:flex-col max-md:items-start">
        <div>
          <h2 className="text-[40px] font-black leading-[1.12] text-[#242426] max-sm:text-[30px]">
            Our <span className="text-[#ff4d0a]">Regular</span> Menu
          </h2>
          <p className="mt-3 text-sm leading-[1.45] text-[#8d8a90]">
            There are our regular menus. You can add, edit, delete and open info.
          </p>
        </div>
        <Button
          className="h-[42px] min-w-[110px] rounded-full bg-[#ff6b2b] text-sm font-black text-white hover:bg-[#ed5c1f]"
          onClick={onAddDish}
          type="button"
        >
          <Plus size={17} />
          Add
        </Button>
      </div>

      <form
        className="mb-9 mt-5 flex max-w-[520px] items-center gap-3 rounded-full border border-[#ffd9ca] bg-[#fff6f1] py-2 pl-5 pr-2 max-sm:flex-wrap max-sm:rounded-2xl"
        onSubmit={onSearch}
      >
        <Search className="shrink-0 text-[#69666b]" size={18} />
        <Input
          className="h-9 flex-1 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 max-sm:min-w-[180px]"
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search by name"
          value={query}
        />
        <Button className="h-9 rounded-full bg-[#242426] px-6 font-extrabold text-white hover:bg-[#3a3a3d]" type="submit">
          Search
        </Button>
      </form>

      {loading ? (
        <div className="flex items-center justify-center gap-3 px-5 py-[60px] text-2xl font-black text-[#ff4d0a]">
          <Loader2 className="animate-spin" />
          Loading...
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-x-[110px] gap-y-[90px] pt-5 max-lg:grid-cols-2 max-md:grid-cols-1">
          {todos.map((item) => (
            <TodoCard
              item={item}
              key={item.id}
              onEditDish={onEditDish}
              onInfoDish={onInfoDish}
              onRemoveDish={onRemoveDish}
              onToggleDish={onToggleDish}
            />
          ))}
        </div>
      )}

      <div className="mt-12 flex items-center justify-center gap-5">
        <Button
          className="rounded-full bg-[#242426] px-6 font-extrabold text-white hover:bg-[#3a3a3d]"
          disabled={pageNumber === 1}
          onClick={() => setPageNumber(pageNumber - 1)}
          type="button"
        >
          Prev
        </Button>
        <span className="font-bold text-[#242426]">Page {pageNumber}</span>
        <Button
          className="rounded-full bg-[#242426] px-6 font-extrabold text-white hover:bg-[#3a3a3d]"
          onClick={() => setPageNumber(pageNumber + 1)}
          type="button"
        >
          Next
        </Button>
      </div>
    </section>
  );
}
