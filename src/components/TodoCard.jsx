import { CheckCircle2, Flame, Heart, Info, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TodoMedia } from "@/components/TodoMedia";
export function TodoCard({ todo, onInfo, onEdit, onDelete, onToggle, busy }) {
    return (<article className="group rounded-[8px] border border-white/8 bg-[#1b1228] p-3 shadow-[0_22px_65px_rgba(0,0,0,0.22)] transition hover:-translate-y-1 hover:border-fuchsia-400/40">
      <div className="relative aspect-[1.28] overflow-hidden rounded-[6px] bg-[#251733]">
        <TodoMedia images={todo.images} title={todo.name}/>
        <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-[6px] bg-white/10 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          <Heart className="h-3.5 w-3.5"/>
          341
        </div>
        <div className="absolute right-3 top-3 flex items-center gap-1 opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
          <button type="button" title="Info" onClick={() => onInfo(todo)} className="grid h-9 w-9 place-items-center rounded-[6px] bg-[#12091e]/75 text-white backdrop-blur transition hover:bg-cyan-500/25">
            <Info className="h-4 w-4"/>
          </button>
          <button type="button" title="Edit" onClick={() => onEdit(todo)} className="grid h-9 w-9 place-items-center rounded-[6px] bg-[#12091e]/75 text-white backdrop-blur transition hover:bg-fuchsia-500/25">
            <Pencil className="h-4 w-4"/>
          </button>
          <button type="button" title="Delete" onClick={() => onDelete(todo)} className="grid h-9 w-9 place-items-center rounded-[6px] bg-[#12091e]/75 text-white backdrop-blur transition hover:bg-rose-500/30">
            <Trash2 className="h-4 w-4"/>
          </button>
        </div>
      </div>

      <div className="grid gap-4 px-2 pb-2 pt-4">
        <div className="flex items-start gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-white bg-[linear-gradient(135deg,#f5d3c4,#1a7ad1)] text-xs font-bold text-[#130a21]">
            JS
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold tracking-wide text-white">{todo.name}</h3>
            <p className="text-xs font-medium text-white/55">By @JSmith</p>
          </div>
        </div>

        <p className="line-clamp-2 min-h-10 text-sm leading-5 text-white/55">{todo.description}</p>

        <div className="flex items-center justify-between gap-3 text-sm">
          <button type="button" onClick={() => onToggle(todo)} disabled={busy} className="inline-flex items-center gap-2 rounded-[6px] px-1 py-1 text-white/75 transition hover:text-white disabled:opacity-50">
            {todo.isCompleted ? (<CheckCircle2 className="h-4 w-4 text-emerald-300"/>) : (<Flame className="h-4 w-4 text-orange-300"/>)}
            <span>{todo.isCompleted ? "Listed" : "On Sale 🔥"}</span>
          </button>
          <div className="text-right">
            <div className="flex items-center justify-end gap-1 font-bold text-white">
              <img src="/vuesax/bold/ethereum-(eth).svg" alt="" className="h-4 w-4" aria-hidden="true"/>
              4,89 ETH
            </div>
            <div className="text-xs text-white/50">($ 654,874.86)</div>
          </div>
        </div>

        <Button type="button" onClick={() => onInfo(todo)} className="w-full">
          Buy Now
        </Button>
      </div>
    </article>);
}
