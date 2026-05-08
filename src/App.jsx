import { useCallback, useEffect, useMemo, useReducer } from "react";
import { ArrowRight, CircleDollarSign, Coins, Gem, Loader2, Plus, Search, Shield, Sparkles, UserRound, WalletCards } from "lucide-react";
import { A11y, Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { addTodoImages, createTodo, deleteTodo, deleteTodoImage, fetchTodos, getTodo, toggleCompleted, updateTodo } from "@/lib/api";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertActionButton, AlertCancelButton, AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { TodoCard } from "@/components/TodoCard";
import { TodoForm } from "@/components/TodoForm";
import { TodoMedia } from "@/components/TodoMedia";
const initialState = {
    todos: [],
    query: "",
    pageNumber: 1,
    pageSize: 8,
    loading: false,
    submitting: false,
    error: null,
    dialog: null,
    activeTodo: null,
    deleteCandidate: null,
    imageDeletingId: null,
    toggleBusyId: null
};
function reducer(state, action) {
    switch (action.type) {
        case "FETCH_START":
            return { ...state, loading: true, error: null };
        case "FETCH_SUCCESS":
            return { ...state, loading: false, todos: action.payload, error: null };
        case "FETCH_ERROR":
            return { ...state, loading: false, error: action.payload };
        case "SET_QUERY":
            return { ...state, query: action.payload, pageNumber: 1 };
        case "SET_PAGE":
            return { ...state, pageNumber: Math.max(1, action.payload) };
        case "SET_PAGE_SIZE":
            return { ...state, pageSize: action.payload, pageNumber: 1 };
        case "OPEN_DIALOG":
            return {
                ...state,
                dialog: action.payload.dialog,
                activeTodo: action.payload.todo ?? null,
                error: null
            };
        case "CLOSE_DIALOG":
            return { ...state, dialog: null, activeTodo: null };
        case "SET_ACTIVE_TODO":
            return { ...state, activeTodo: action.payload };
        case "SET_DELETE_CANDIDATE":
            return { ...state, deleteCandidate: action.payload };
        case "SET_SUBMITTING":
            return { ...state, submitting: action.payload };
        case "SET_IMAGE_DELETING":
            return { ...state, imageDeletingId: action.payload };
        case "REMOVE_IMAGE": {
            const removeImage = (todo) => ({
                ...todo,
                images: todo.images.filter((image) => image.id !== action.payload)
            });
            return {
                ...state,
                todos: state.todos.map((todo) => removeImage(todo)),
                activeTodo: state.activeTodo ? removeImage(state.activeTodo) : null
            };
        }
        case "SET_TOGGLE_BUSY":
            return { ...state, toggleBusyId: action.payload };
        case "TOGGLE_TODO_LOCAL":
            return {
                ...state,
                todos: state.todos.map((todo) => todo.id === action.payload ? { ...todo, isCompleted: !todo.isCompleted } : todo),
                activeTodo: state.activeTodo?.id === action.payload
                    ? { ...state.activeTodo, isCompleted: !state.activeTodo.isCompleted }
                    : state.activeTodo
            };
        default:
            return state;
    }
}
const wallets = [
    { name: "Metamask", icon: WalletCards },
    { name: "Binance", icon: Coins },
    { name: "Trust Wallet", icon: Shield },
    { name: "Alpha", icon: CircleDollarSign },
    { name: "CoinGecko", icon: Gem }
];
const howItWorks = [
    "Set Up Your Wallet",
    "Create Your Collection",
    "Add Your NFTs",
    "List Them For Sale"
];
const sampleNames = ["Monkey Ape", "Moonfall", "Wired Human", "Racer-To-Go"];
const influencerNames = ["John Smith", "John Smith", "John Smith", "John Smith"];
const privacyIntro = "NFTs are individual tokens with valuable information stored in them. Because they hold a value primarily set by the market and demand, they can be bought and sold just like other physical types of art. NFTs' unique data makes it easy to verify and validate their ownership and the transfer of tokens between owners. What You Need to Know. NFTs are unique cryptographic tokens that exist on a blockchain and cannot be replicated. NFTs can represent real-world items like artwork and real estate. \"Tokenizing\" these real-world tangible assets makes buying, selling, and trading them more efficient while reducing the probability of fraud.";
const privacyLong = `${privacyIntro} ${privacyIntro}`;
const privacySections = [
    {
        title: "About NFTs",
        paragraphs: [privacyIntro]
    },
    {
        title: "About Blockchain",
        paragraphs: [privacyLong]
    },
    {
        title: "Disclaimer Of Information",
        paragraphs: [privacyLong, privacyIntro, privacyLong]
    },
    {
        title: "Your Information Is Save With Us",
        paragraphs: [privacyIntro]
    }
];
function Logo() {
    return (<a href="#top" className="flex items-center gap-3" aria-label="SHIHAMI">
      <span className="grid h-10 w-10 place-items-center rounded-[6px] bg-[linear-gradient(135deg,#ec2c86_0%,#d812d6_42%,#15d6df_100%)] text-2xl font-black text-[#100819]">
        S
      </span>
      <span className="text-3xl font-black tracking-wide text-white">SHIHAMI</span>
    </a>);
}
function SectionTitle({ eyebrow, title, align = "left" }) {
    return (<div className={cn("mb-10", align === "center" && "text-center")}>
      {eyebrow ? (<p className="mb-5 text-base text-white/60">
          {eyebrow.split("|").map((part, index) => (<span key={part} className={index % 2 ? "text-fuchsia-300" : ""}>
              {part}
            </span>))}
        </p>) : null}
      <h2 className="text-4xl font-black tracking-wide text-white sm:text-6xl">{title}</h2>
    </div>);
}
function HeroPreview({ todos }) {
    const preview = todos.slice(0, 3);
    return (<div className="relative min-h-[360px] w-full">
      <div className="absolute right-[12%] top-8 z-20 w-[52%] min-w-56 rounded-[8px] border border-white/30 bg-white/10 p-3 shadow-[0_24px_90px_rgba(228,16,218,0.25)] backdrop-blur">
        <div className="aspect-square overflow-hidden rounded-[8px]">
          {preview[0] ? (<TodoMedia images={preview[0].images} title={preview[0].name}/>) : (<div className="h-full bg-[linear-gradient(135deg,#20dae3,#d615d6)]"/>)}
        </div>
        <div className="mt-3 text-center">
          <p className="text-lg font-bold text-white">Living OF The Art</p>
          <p className="text-sm font-semibold text-white/75">$ 543,576.13</p>
        </div>
      </div>

      <div className="absolute left-[6%] top-20 w-[38%] min-w-40 rounded-[8px] border border-white/20 bg-white/8 p-3">
        <div className="aspect-square overflow-hidden rounded-[8px]">
          {preview[1] ? (<TodoMedia images={preview[1].images} title={preview[1].name}/>) : (<div className="h-full bg-[linear-gradient(135deg,#fe1bcc,#3925a5)]"/>)}
        </div>
        <p className="mt-3 text-center text-base font-bold text-white">Bleeding Ghost</p>
        <p className="text-center text-xs font-semibold text-white/70">$ 152,793.17</p>
      </div>

      <div className="absolute bottom-2 right-0 w-[38%] min-w-40 rounded-[8px] border border-white/20 bg-white/8 p-3">
        <div className="aspect-square overflow-hidden rounded-[8px]">
          {preview[2] ? (<TodoMedia images={preview[2].images} title={preview[2].name}/>) : (<div className="h-full bg-[linear-gradient(135deg,#f3b24c,#1ec7c7_45%,#e93475)]"/>)}
        </div>
        <p className="mt-3 text-center text-base font-bold text-white">Statue Of Vughae</p>
        <p className="text-center text-xs font-semibold text-white/70">$ 452,968.48</p>
      </div>
    </div>);
}
function CollectionCarousel({ todos }) {
    const slides = todos.length ? todos : [];
    return (<div className="mx-auto max-w-5xl">
      {slides.length ? (<Swiper modules={[EffectCoverflow, Pagination, A11y, Autoplay]} effect="coverflow" centeredSlides loop={slides.length > 3} slidesPerView="auto" autoplay={{ delay: 3200, disableOnInteraction: false }} pagination={{ clickable: true }} coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 170,
                modifier: 1.2,
                slideShadows: false
            }} className="collection-swiper min-h-[320px]">
          {slides.map((todo, index) => (<SwiperSlide key={todo.id} className="max-w-[300px]">
              <div className={cn("aspect-[0.78] overflow-hidden rounded-[8px] border bg-[#1b1228]", index === 0 ? "border-fuchsia-400" : "border-fuchsia-500/40")}>
                <TodoMedia images={todo.images} title={todo.name}/>
              </div>
            </SwiperSlide>))}
        </Swiper>) : (<div className="grid min-h-[300px] place-items-center rounded-[8px] border border-white/10 bg-[#1b1228] text-white/50">
          No collection yet
        </div>)}
    </div>);
}
function PrivacyPolicy() {
    return (<section id="privacy" className="privacy-section px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-24 text-center">
          <h2 className="text-5xl font-normal tracking-wide text-white sm:text-7xl lg:text-8xl">
            Privacy Policy
          </h2>
          <p className="mt-10 text-xl text-white/70">
            Before Trading And Investment, Please Have A Look At This
          </p>
        </div>

        <div className="grid gap-20">
          {privacySections.map((section) => (<article key={section.title} className="border-b border-white/20 pb-16">
              <h3 className="mb-9 text-3xl font-normal tracking-wide text-white sm:text-4xl">
                {section.title}
              </h3>
              <div className="grid gap-8">
                {section.paragraphs.map((paragraph, index) => (<p key={`${section.title}-${index}`} className="max-w-[112rem] text-lg leading-9 text-white/55">
                    {paragraph}
                  </p>))}
              </div>
            </article>))}
        </div>
      </div>
    </section>);
}
function App() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const loadTodos = useCallback(async () => {
        dispatch({ type: "FETCH_START" });
        try {
            const todos = await fetchTodos(state.query, state.pageNumber, state.pageSize);
            dispatch({ type: "FETCH_SUCCESS", payload: todos });
        }
        catch (error) {
            dispatch({
                type: "FETCH_ERROR",
                payload: error instanceof Error ? error.message : "Failed to load todos"
            });
        }
    }, [state.pageNumber, state.pageSize, state.query]);
    useEffect(() => {
        const timeout = window.setTimeout(() => {
            void loadTodos();
        }, 300);
        return () => window.clearTimeout(timeout);
    }, [loadTodos]);
    const activeTodo = state.activeTodo;
    const hasNextPage = state.todos.length === state.pageSize;
    const heroTodos = useMemo(() => state.todos.slice(0, 3), [state.todos]);
    const auctionItems = useMemo(() => state.todos.length
        ? state.todos.slice(0, 4).map((todo) => ({
            id: todo.id,
            title: todo.name,
            todo
        }))
        : sampleNames.map((title) => ({
            id: title,
            title,
            todo: null
        })), [state.todos]);
    const openInfo = async (todo) => {
        dispatch({ type: "OPEN_DIALOG", payload: { dialog: "info", todo } });
        try {
            const freshTodo = await getTodo(todo.id);
            if (freshTodo) {
                dispatch({ type: "SET_ACTIVE_TODO", payload: freshTodo });
            }
        }
        catch {
            dispatch({ type: "SET_ACTIVE_TODO", payload: todo });
        }
    };
    const handleCreate = async (payload) => {
        dispatch({ type: "SET_SUBMITTING", payload: true });
        try {
            await createTodo(payload);
            dispatch({ type: "CLOSE_DIALOG" });
            dispatch({ type: "SET_PAGE", payload: 1 });
            await loadTodos();
        }
        catch (error) {
            dispatch({
                type: "FETCH_ERROR",
                payload: error instanceof Error ? error.message : "Failed to create todo"
            });
        }
        finally {
            dispatch({ type: "SET_SUBMITTING", payload: false });
        }
    };
    const handleUpdate = async (payload) => {
        if (!activeTodo) {
            return;
        }
        dispatch({ type: "SET_SUBMITTING", payload: true });
        try {
            await updateTodo(activeTodo.id, payload);
            await addTodoImages(activeTodo.id, payload.images);
            dispatch({ type: "CLOSE_DIALOG" });
            await loadTodos();
        }
        catch (error) {
            dispatch({
                type: "FETCH_ERROR",
                payload: error instanceof Error ? error.message : "Failed to update todo"
            });
        }
        finally {
            dispatch({ type: "SET_SUBMITTING", payload: false });
        }
    };
    const handleDelete = async () => {
        if (!state.deleteCandidate) {
            return;
        }
        dispatch({ type: "SET_SUBMITTING", payload: true });
        try {
            await deleteTodo(state.deleteCandidate.id);
            dispatch({ type: "SET_DELETE_CANDIDATE", payload: null });
            await loadTodos();
        }
        catch (error) {
            dispatch({
                type: "FETCH_ERROR",
                payload: error instanceof Error ? error.message : "Failed to delete todo"
            });
        }
        finally {
            dispatch({ type: "SET_SUBMITTING", payload: false });
        }
    };
    const handleDeleteImage = async (imageId) => {
        dispatch({ type: "SET_IMAGE_DELETING", payload: imageId });
        try {
            await deleteTodoImage(imageId);
            dispatch({ type: "REMOVE_IMAGE", payload: imageId });
            await loadTodos();
        }
        catch (error) {
            dispatch({
                type: "FETCH_ERROR",
                payload: error instanceof Error ? error.message : "Failed to delete image"
            });
        }
        finally {
            dispatch({ type: "SET_IMAGE_DELETING", payload: null });
        }
    };
    const handleToggle = async (todo) => {
        dispatch({ type: "SET_TOGGLE_BUSY", payload: todo.id });
        try {
            await toggleCompleted(todo.id);
            dispatch({ type: "TOGGLE_TODO_LOCAL", payload: todo.id });
        }
        catch (error) {
            dispatch({
                type: "FETCH_ERROR",
                payload: error instanceof Error ? error.message : "Failed to update status"
            });
        }
        finally {
            dispatch({ type: "SET_TOGGLE_BUSY", payload: null });
        }
    };
    return (<main id="top" className="min-h-screen overflow-hidden bg-[#0e0618] text-white">
      <div className="fixed right-5 top-1/2 z-40 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white/80 backdrop-blur lg:grid">
        <ArrowRight className="-rotate-90"/>
      </div>

      <header className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-8">
        <Logo />
        <nav className="hidden items-center gap-8 rounded-[6px] bg-white/[0.07] px-9 py-5 text-sm font-semibold text-white/70 shadow-[0_20px_60px_rgba(0,0,0,0.25)] lg:flex">
          <a href="#explore" className="transition hover:text-white">
            EXPLORE
          </a>
          <a href="#trending" className="transition hover:text-white">
            TRENDING NFTs
          </a>
          <a href="#auctioned" className="transition hover:text-white">
            AUCTIONED NFTs
          </a>
          <a href="#influencers" className="transition hover:text-white">
            INFLUENCERS
          </a>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="neon" size="sm" className="hidden sm:inline-flex">
            Connect Wallet
          </Button>
          <div className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#130a21]">
            <UserRound className="h-5 w-5"/>
          </div>
        </div>
      </header>

      <section id="explore" className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-10 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <h1 className="max-w-3xl text-4xl font-black uppercase leading-tight tracking-wide text-white sm:text-6xl">
            EXPLORE, CREATE AND SELL YOUR NFT’S ON SHIHAMI
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-white/60">
            Shihami Is The World’s First And Largest NFT/Avatar Marketplace
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button variant="neon" onClick={() => document.getElementById("trending")?.scrollIntoView()}>
              Explore More
            </Button>
            <Button variant="outline" onClick={() => dispatch({ type: "OPEN_DIALOG", payload: { dialog: "create" } })}>
              <Plus className="h-4 w-4"/>
              Create
            </Button>
          </div>

          <div className="mt-10 grid gap-3 rounded-[8px] border border-white/10 bg-white/[0.04] p-4 sm:grid-cols-[1fr_auto_auto]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"/>
              <Input value={state.query} onChange={(event) => dispatch({ type: "SET_QUERY", payload: event.currentTarget.value })} className="pl-10" placeholder="Search collection"/>
            </div>
            <select value={state.pageSize} onChange={(event) => dispatch({ type: "SET_PAGE_SIZE", payload: Number(event.currentTarget.value) })} className="h-11 rounded-[6px] border border-white/10 bg-[#130a21] px-4 text-sm font-semibold text-white outline-none focus:border-fuchsia-400" aria-label="Page size">
              <option value={4}>4</option>
              <option value={8}>8</option>
              <option value={12}>12</option>
            </select>
            <Button variant="neon" onClick={() => dispatch({ type: "OPEN_DIALOG", payload: { dialog: "create" } })}>
              <Plus className="h-4 w-4"/>
              Add NFT
            </Button>
          </div>
        </div>

        <HeroPreview todos={heroTodos}/>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionTitle align="center" eyebrow="Trade With |World’s Most Trusted And Fastest Wallets" title="Wallets We Support"/>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {wallets.map(({ name, icon: Icon }) => (<div key={name} className="grid min-h-56 place-items-center gap-5 rounded-[8px] border border-white/8 bg-[#1b1228] p-6">
              <div className="grid h-24 w-24 place-items-center rounded-full bg-white/10">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-[#130a21]">
                  <Icon className="h-8 w-8"/>
                </span>
              </div>
              <p className="font-semibold text-white/85">{name}</p>
            </div>))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionTitle align="center" title="How it works"/>
        <div className="grid gap-8 lg:grid-cols-4">
          {howItWorks.map((step, index) => (<div key={step} className="relative grid place-items-center gap-5 text-center">
              <div className="grid h-20 w-20 place-items-center rounded-full bg-white/10 text-fuchsia-300">
                <Sparkles className="h-7 w-7"/>
              </div>
              <p className="font-bold text-white/85">{step}</p>
              {index < howItWorks.length - 1 ? (<span className="absolute right-[-18%] top-9 hidden w-[35%] border-t border-dashed border-white/60 lg:block"/>) : null}
            </div>))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionTitle align="center" eyebrow="Explore Our |Newly Released NFT Collection" title="Our Collection"/>
        <CollectionCarousel todos={state.todos}/>
      </section>

      <section id="trending" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle eyebrow="Most Loved NFTs Of The Time" title="Hot Trending NFTs"/>
          <Button variant="outline" size="sm" onClick={() => dispatch({ type: "SET_PAGE", payload: 1 })}>
            View All
          </Button>
        </div>

        {state.error ? (<div className="mb-6 rounded-[8px] border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-rose-100">
            {state.error}
          </div>) : null}

        {state.loading ? (<div className="grid min-h-80 place-items-center rounded-[8px] border border-white/10 bg-white/[0.03]">
            <Loader2 className="h-10 w-10 animate-spin text-fuchsia-300"/>
          </div>) : state.todos.length ? (<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {state.todos.map((todo) => (<TodoCard key={todo.id} todo={todo} busy={state.toggleBusyId === todo.id} onInfo={openInfo} onEdit={(selectedTodo) => dispatch({
                    type: "OPEN_DIALOG",
                    payload: { dialog: "edit", todo: selectedTodo }
                })} onDelete={(selectedTodo) => dispatch({ type: "SET_DELETE_CANDIDATE", payload: selectedTodo })} onToggle={handleToggle}/>))}
          </div>) : (<div className="grid min-h-80 place-items-center rounded-[8px] border border-white/10 bg-white/[0.03] text-center">
            <div>
              <p className="text-2xl font-bold text-white">No collection yet</p>
              <p className="mt-2 text-white/55">Create</p>
            </div>
          </div>)}

        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-white/50">
            Page {state.pageNumber} · {state.pageSize} cards
          </p>
          <div className="flex gap-3">
            <Button variant="outline" disabled={state.pageNumber === 1 || state.loading} onClick={() => dispatch({ type: "SET_PAGE", payload: state.pageNumber - 1 })}>
              Prev
            </Button>
            <Button variant="outline" disabled={!hasNextPage || state.loading} onClick={() => dispatch({ type: "SET_PAGE", payload: state.pageNumber + 1 })}>
              Next
            </Button>
          </div>
        </div>
      </section>

      <section id="auctioned" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle eyebrow="Most Appreciated NFTs On Sale For The Day" title="Live Auction NFTs"/>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {auctionItems.map((item, index) => {
            const { id, title, todo } = item;
            return (<div key={id} className="rounded-[8px] border border-white/8 bg-[#1b1228] p-3">
                <div className="aspect-[1.28] overflow-hidden rounded-[6px]">
                  {todo ? (<TodoMedia images={todo.images} title={todo.name}/>) : (<div className="h-full bg-[linear-gradient(135deg,#32225f,#18cbd1,#f02dc0)]"/>)}
                </div>
                <div className="grid gap-3 px-2 pb-2 pt-4">
                  <h3 className="text-lg font-bold text-white">{title}</h3>
                  <p className="text-xs text-white/55">By @JSmith</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/70">On Sale 🔥</span>
                    <span className="inline-flex items-center gap-1 font-bold text-white">
                      <img src="/vuesax/bold/ethereum-(eth).svg" alt="" className="h-4 w-4" aria-hidden="true"/>
                      4,89 ETH
                    </span>
                  </div>
                  <Button onClick={() => (todo ? openInfo(todo) : undefined)}>Buy Now</Button>
                </div>
              </div>);
        })}
        </div>
      </section>

      <section id="influencers" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle eyebrow="Watch And Follow Celebrities To Get The Best Collection Of NFTs" title="Joined Influencers"/>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {influencerNames.concat(influencerNames).map((name, index) => (<div key={`${name}-${index}`} className="rounded-[8px] border border-white/8 bg-[#1b1228] p-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-square rounded-[8px] bg-[linear-gradient(135deg,#18d5df,#f12bbf)]"/>
                <div className="aspect-square rounded-[8px] bg-[linear-gradient(135deg,#221c52,#f0a72b,#d71dd0)]"/>
              </div>
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <div className="mb-3 grid h-16 w-16 place-items-center rounded-full border-4 border-[#130a21] bg-white text-[#130a21]">
                    <UserRound className="h-7 w-7"/>
                  </div>
                  <p className="font-bold text-white">{name}</p>
                  <p className="text-sm text-white/45">@Jsmith</p>
                </div>
                <Button variant="outline" size="sm">
                  Follow
                </Button>
              </div>
            </div>))}
        </div>
      </section>

      <PrivacyPolicy />

      <section className="mx-auto max-w-5xl px-5 py-24 text-center">
        <h2 className="text-4xl font-black tracking-wide text-white sm:text-5xl">
          Ready For Next NFT Drop?
        </h2>
        <div className="mx-auto mt-9 flex max-w-xl rounded-[8px] border border-fuchsia-500/50 bg-[#130a21] p-2">
          <Input className="border-0 bg-transparent" placeholder="info@gmail.com"/>
          <Button variant="neon" size="icon" aria-label="Submit email">
            <ArrowRight className="h-5 w-5"/>
          </Button>
        </div>
      </section>

      <footer className="border-t border-white/8 bg-[#12091e] px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_1fr_0.55fr_0.6fr]">
          <Logo />
          <div>
            <p className="max-w-sm leading-7 text-white/55">
              Shihami is the world’s leading NFTs marketplace where you can discover, sell and bid
              NFTs and get rich
            </p>
            <div className="mt-6 flex gap-5 text-fuchsia-300">
              <span>▶</span>
              <span>♥</span>
              <span>f</span>
              <span>g+</span>
            </div>
            <p className="mt-8 text-white/40">All rights reserved @Faizansayani</p>
          </div>
          <div>
            <h3 className="font-bold text-white">About</h3>
            <ul className="mt-5 grid gap-4 text-white/45">
              <li>About NFT</li>
              <li>Live Auctions</li>
              <li>NFT Blog</li>
              <li>Activity</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white">Support</h3>
            <ul className="mt-5 grid gap-4 text-white/45">
              <li>Help &amp; Support</li>
              <li>Item Details</li>
              <li>Author Profile</li>
              <li>Collection</li>
            </ul>
          </div>
        </div>
      </footer>

      <Dialog open={state.dialog === "create"} onOpenChange={(open) => !open && dispatch({ type: "CLOSE_DIALOG" })}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Your Collection</DialogTitle>
            <DialogDescription>Add a new NFT card with Name, Description and Images.</DialogDescription>
          </DialogHeader>
          <TodoForm mode="create" submitting={state.submitting} onSubmit={handleCreate}/>
        </DialogContent>
      </Dialog>

      <Dialog open={state.dialog === "edit"} onOpenChange={(open) => !open && dispatch({ type: "CLOSE_DIALOG" })}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit NFT</DialogTitle>
            <DialogDescription>Update text, add new photos or delete old photos.</DialogDescription>
          </DialogHeader>
          <TodoForm mode="edit" todo={activeTodo} submitting={state.submitting} imageDeletingId={state.imageDeletingId} onSubmit={handleUpdate} onDeleteImage={handleDeleteImage}/>
        </DialogContent>
      </Dialog>

      <Dialog open={state.dialog === "info"} onOpenChange={(open) => !open && dispatch({ type: "CLOSE_DIALOG" })}>
        <DialogContent className="max-w-4xl">
          {activeTodo ? (<div className="grid gap-6 lg:grid-cols-[0.95fr_1fr]">
              <div className="min-h-72 overflow-hidden rounded-[8px] border border-white/10 bg-[#100819]">
                <TodoMedia images={activeTodo.images} title={activeTodo.name}/>
              </div>
              <div>
                <DialogHeader>
                  <DialogTitle>{activeTodo.name}</DialogTitle>
                  <DialogDescription>{activeTodo.description}</DialogDescription>
                </DialogHeader>
                <div className="mt-6 grid gap-4 rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex justify-between gap-4">
                    <span className="text-white/55">By @JSmith</span>
                    <span className="inline-flex items-center gap-1 font-bold text-white">
                      <img src="/vuesax/bold/ethereum-(eth).svg" alt="" className="h-4 w-4" aria-hidden="true"/>
                      4,89 ETH
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/55">On Sale 🔥</span>
                    <span className="text-white/75">($ 654,874.86)</span>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button onClick={() => dispatch({ type: "OPEN_DIALOG", payload: { dialog: "edit", todo: activeTodo } })}>
                      Edit
                    </Button>
                    <Button variant="danger" onClick={() => {
                dispatch({ type: "CLOSE_DIALOG" });
                dispatch({ type: "SET_DELETE_CANDIDATE", payload: activeTodo });
            }}>
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>) : null}
        </DialogContent>
      </Dialog>

      <AlertDialog open={Boolean(state.deleteCandidate)} onOpenChange={(open) => !open && dispatch({ type: "SET_DELETE_CANDIDATE", payload: null })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete NFT?</AlertDialogTitle>
            <AlertDialogDescription>
              This will delete “{state.deleteCandidate?.name}” from the collection.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertCancelButton disabled={state.submitting}>Cancel</AlertCancelButton>
            <AlertActionButton onClick={handleDelete} disabled={state.submitting}>
              {state.submitting ? "Deleting..." : "Delete"}
            </AlertActionButton>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>);
}
export default App;
