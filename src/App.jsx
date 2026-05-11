import { useState } from "react"
import { useFormik } from "formik"
import * as Yup from "yup"
import {
  ArrowUpDown,
  CircleDollarSign,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  Filter,
  Info,
  LogOut,
  MoreVertical,
  Pencil,
  Plus,
  PlusCircle,
  Search,
  Settings,
  Trash2,
  UserRound,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const formSchema = Yup.object({
  name: Yup.string().required("Required"),
  url: Yup.string().required("Required"),
  cardNumber: Yup.string().required("Required"),
  assignedTo: Yup.string().required("Required"),
  email: Yup.string().email("Wrong email").required("Required"),
  lastTransaction: Yup.string().required("Required"),
  amount: Yup.number().required("Required"),
  status: Yup.string().required("Required"),
  endDate: Yup.string().required("Required"),
  balance: Yup.number().required("Required"),
  validThru: Yup.string().required("Required"),
  cvv: Yup.string().required("Required"),
})

const emptyCard = {
  name: "",
  logo: "figma",
  logoUrl: "",
  logoFile: "",
  url: "",
  cardType: "Visa",
  cardNumber: "",
  assignedTo: "Itai Bracha",
  email: "ItaiBracha31@gmail.com",
  lastTransaction: "2022-01-02",
  amount: 783.22,
  status: "done",
  endDate: "2022-01-12",
  balance: 4570.8,
  validThru: "12/24",
  cvv: "344",
}

const fallbackCard = {
  ...emptyCard,
  name: "Card",
  cardNumber: "5294243647802468",
}

const initialCards = [
  {
    ...emptyCard,
    id: "figma",
    name: "Figma",
    logo: "figma",
    url: "https://www.figma.com/",
    cardNumber: "5294243647802468",
  },
  {
    ...emptyCard,
    id: "adobe-xd",
    name: "Adobe XD",
    logo: "xd",
    url: "https://www.adobe.com/...",
    cardNumber: "5294243647802468",
  },
  {
    ...emptyCard,
    id: "mailchimp",
    name: "Mailchimp",
    logo: "mailchimp",
    url: "https://mailchimp.com/",
    cardNumber: "5294243647802468",
  },
  {
    ...emptyCard,
    id: "wix",
    name: "WIX",
    logo: "wix",
    url: "https://www.wix.com/",
    cardNumber: "5294243647802468",
    status: "pending",
  },
  {
    ...emptyCard,
    id: "youtube",
    name: "Youtube",
    logo: "youtube",
    url: "https://www.youtube.com/",
    cardNumber: "5294243647802468",
    status: "pending",
  },
]

const makeId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`

function formatMoney(value) {
  return `$${Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

function formatBalance(value) {
  return Number(value || 0)
    .toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
    .replace(".", ",")
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
    .format(new Date(`${value}T00:00:00`))
    .replace(", ", ",")
}

function formatCardNumber(value) {
  return String(value || "")
    .replace(/\D/g, "")
    .replace(/(.{4})/g, "$1 ")
    .trim()
}

function maskCardNumber(value) {
  return `***** ${String(value || "").slice(-4)}`
}

function normalizeCard(card) {
  return {
    ...card,
    logoUrl: String(card.logoUrl || "").trim(),
    amount: Number(card.amount),
    balance: Number(card.balance),
    cardType: "Visa",
  }
}

function isImageValueReady(value) {
  return value.startsWith("http://") || value.startsWith("https://") || value.startsWith("data:")
}

function getFilteredCards(cards, search, statusFilter, sortBy) {
  const query = search.trim().toLowerCase()
  let filteredCards = cards

  if (query) {
    filteredCards = filteredCards.filter((card) => {
      const name = card.name.toLowerCase()
      const url = card.url.toLowerCase()
      const assignedTo = card.assignedTo.toLowerCase()

      return name.includes(query) || url.includes(query) || assignedTo.includes(query)
    })
  }

  if (statusFilter !== "all") {
    filteredCards = filteredCards.filter((card) => card.status === statusFilter)
  }

  const sortedCards = [...filteredCards]

  if (sortBy === "name") {
    sortedCards.sort((a, b) => a.name.localeCompare(b.name))
  }

  if (sortBy === "amount") {
    sortedCards.sort((a, b) => b.amount - a.amount)
  }

  if (sortBy === "date") {
    sortedCards.sort(
      (a, b) => new Date(b.lastTransaction) - new Date(a.lastTransaction),
    )
  }

  return sortedCards
}

function App() {
  const [cards, setCards] = useState(initialCards)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sortBy, setSortBy] = useState("default")
  const [formOpen, setFormOpen] = useState(false)
  const [formMode, setFormMode] = useState("add")
  const [editingCard, setEditingCard] = useState(null)
  const [infoCard, setInfoCard] = useState(null)
  const [isNumberVisible, setIsNumberVisible] = useState(false)

  const filteredCards = getFilteredCards(cards, search, statusFilter, sortBy)
  const currentCard = cards[0] || fallbackCard

  const openAddForm = () => {
    setFormMode("add")
    setEditingCard(null)
    setFormOpen(true)
  }

  const openEditForm = (card) => {
    setFormMode("edit")
    setEditingCard(card)
    setFormOpen(true)
  }

  const openInfo = (card) => {
    setInfoCard(card)
    setIsNumberVisible(false)
  }

  const deleteCard = (id) => {
    setCards((oldCards) => oldCards.filter((card) => card.id !== id))
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="dashboard">
        <section className="cards-section">
          <h1>Cards</h1>
          <div className="cards-row">
            <CreditPreview card={currentCard} />
            <button className="add-card-tile" type="button" onClick={openAddForm}>
              <PlusCircle size={37} strokeWidth={1.7} />
              <span>Add new Card</span>
            </button>
          </div>
        </section>

        <section className="transactions-section">
          <h2>Transactions</h2>

          <div className="filters-row">
            <div className="filter-left">
              <div className="search-control">
                <Search size={20} strokeWidth={1.8} />
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search for...."
                />
              </div>
              <SplitButton label="Plug & Pay" icon={<CircleDollarSign />} />
              <SplitButton label="Employee" icon={<UserRound />} />
              <FilterSelect value={statusFilter} onChange={setStatusFilter} />
              <SplitButton label="Type" icon={<Filter />} />
            </div>

            <div className="filter-right">
              <SortSelect value={sortBy} onChange={setSortBy} />
              <Button className="download-button" size="icon" type="button">
                <Download size={24} />
              </Button>
            </div>
          </div>

          <TransactionsTable
            cards={filteredCards}
            onAdd={openAddForm}
            onEdit={openEditForm}
            onInfo={openInfo}
            onDelete={deleteCard}
          />
        </section>
      </main>

      <CardFormDialog
        card={editingCard}
        mode={formMode}
        open={formOpen}
        setCards={setCards}
        setEditingCard={setEditingCard}
        onOpenChange={(open) => {
          setFormOpen(open)
          if (!open) setEditingCard(null)
        }}
      />

      <InfoDialog
        card={infoCard}
        open={Boolean(infoCard)}
        numberVisible={isNumberVisible}
        onOpenChange={(open) => {
          if (!open) setInfoCard(null)
        }}
        onToggleNumber={() => setIsNumberVisible((value) => !value)}
      />
    </div>
  )
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="/assets/brand-mark.png" alt="E-Cards mark" />
        <span>E-Cards</span>
      </div>

      <nav className="sidebar-nav">
        <a className="nav-item muted" href="#transactions">
          <ArrowUpDown size={21} />
          <span>Transactions</span>
        </a>
        <a className="nav-item active" href="#cards">
          <CreditCard size={22} />
          <span>Cards</span>
        </a>
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-line" />
        <div className="profile">
          <img src="/assets/avatar.png" alt="Itai Bracha" />
          <div>
            <strong>Itai Bracha</strong>
            <span>Itaibrahca31@gmail.com</span>
          </div>
        </div>
        <a className="bottom-link" href="#settings">
          <Settings size={21} />
          <span>Settings</span>
        </a>
        <a className="bottom-link" href="#logout">
          <LogOut size={22} />
          <span>Logout</span>
        </a>
      </div>
    </aside>
  )
}

function CreditPreview({ card }) {
  return (
    <article className="credit-card">
      <div className="card-circle large" />
      <div className="card-circle small" />
      <div className="credit-card-top">
        <div>
          <span>Current Balance</span>
          <strong>${formatBalance(card.balance)}</strong>
        </div>
        <img src="/assets/visa-logo.png" alt="Visa" />
      </div>
      <div className="credit-number">{formatCardNumber(card.cardNumber)}</div>
      <div className="credit-card-bottom">
        <div>
          <span>NAME</span>
          <strong>{card.assignedTo}</strong>
        </div>
        <div>
          <span>VALID THRU</span>
          <strong>{card.validThru}</strong>
        </div>
        <div>
          <span>CVV</span>
          <strong>{card.cvv}</strong>
        </div>
      </div>
    </article>
  )
}

function SplitButton({ label, icon }) {
  return (
    <button className="split-button" type="button">
      <span>{label}</span>
      <span className="split-button-icon">{icon}</span>
    </button>
  )
}

function FilterSelect({ value, onChange }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="status-trigger">
        <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">Status</SelectItem>
        <SelectItem value="done">Done</SelectItem>
        <SelectItem value="pending">Pending</SelectItem>
      </SelectContent>
    </Select>
  )
}

function SortSelect({ value, onChange }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="sort-trigger">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="default">Sort by</SelectItem>
        <SelectItem value="name">Name</SelectItem>
        <SelectItem value="amount">Total used</SelectItem>
        <SelectItem value="date">Last transaction</SelectItem>
      </SelectContent>
    </Select>
  )
}

function TransactionsTable({ cards, onAdd, onEdit, onInfo, onDelete }) {
  return (
    <div className="transactions-card">
      <div className="table-head table-grid">
        <span className="fake-check" />
        <span>Name</span>
        <span>Card</span>
        <span>Assigned to</span>
        <span>Last Transaction</span>
        <span>Status</span>
        <span>End date</span>
        <span>Total Used</span>
        <span />
      </div>

      <div className="table-body">
        {cards.map((card) => (
          <div className="table-row table-grid" key={card.id}>
            <span className="fake-check" />
            <div className="merchant-cell">
              <ServiceLogo
                image={card.logoFile || card.logoUrl}
                type={card.logo}
                name={card.name}
              />
              <div>
                <strong>{card.name}</strong>
                <span>{card.url}</span>
              </div>
            </div>
            <div className="stack-cell">
              <strong>{card.cardType}</strong>
              <span>{maskCardNumber(card.cardNumber)}</span>
            </div>
            <div className="stack-cell">
              <strong>{card.assignedTo}</strong>
              <span>{card.email}</span>
            </div>
            <div className="stack-cell">
              <strong>{formatDate(card.lastTransaction)}</strong>
              <span>{formatMoney(card.amount)}</span>
            </div>
            <StatusPill status={card.status} />
            <span className="date-cell">{formatDate(card.endDate)}</span>
            <strong className="total-cell">{formatMoney(card.amount)}</strong>
            <RowActions
              card={card}
              onEdit={onEdit}
              onInfo={onInfo}
              onDelete={onDelete}
            />
          </div>
        ))}

        {cards.length === 0 && (
          <div className="empty-row">
            <span>No cards found</span>
            <Button type="button" onClick={onAdd}>
              <Plus size={16} />
              Add card
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

function RowActions({ card, onEdit, onInfo, onDelete }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="row-menu-button" size="icon" variant="ghost">
          <MoreVertical size={24} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onInfo(card)}>
          <Info />
          Info
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onEdit(card)}>
          <Pencil />
          Edit
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="dropdown-delete"
          onClick={() => onDelete(card.id)}
        >
          <Trash2 />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function ServiceLogo({ image, type, name }) {
  const logoClass = image
    ? "service-logo"
    : `service-logo service-logo-${type}`

  return (
    <span className={logoClass}>
      {image && <img src={image} alt={`${name} logo`} />}
      {!image && type === "figma" && (
        <>
          <i />
          <i />
          <i />
          <i />
          <i />
        </>
      )}
      {!image && type === "xd" && <b>Xd</b>}
      {!image && type === "mailchimp" && <b>mc</b>}
      {!image && type === "wix" && <b>W</b>}
      {!image && type === "youtube" && <b /> }
      {!image && !["figma", "xd", "mailchimp", "wix", "youtube"].includes(type) && (
        <b>{name.slice(0, 1)}</b>
      )}
    </span>
  )
}

function StatusPill({ status }) {
  const label = status === "done" ? "Done" : "Pending"

  return (
    <span className={`status-pill ${status}`}>
      <i />
      {label}
    </span>
  )
}

function CardFormDialog({
  card,
  mode,
  open,
  setCards,
  setEditingCard,
  onOpenChange,
}) {
  const title = mode === "edit" ? "Edit card" : "Add new card"
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: { ...emptyCard, ...card },
    validationSchema: formSchema,
    onSubmit: (values) => {
      const newCard = normalizeCard(values)

      if (mode === "edit" && card) {
        setCards((oldCards) =>
          oldCards.map((item) => {
            if (item.id === card.id) {
              return { ...item, ...newCard }
            }

            return item
          }),
        )
      } else {
        setCards((oldCards) => [{ ...newCard, id: makeId() }, ...oldCards])
      }

      onOpenChange(false)
      setEditingCard(null)
    },
  })

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="form-dialog">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Fill in the local card data for the transactions table.
          </DialogDescription>
        </DialogHeader>

        <form className="card-form" onSubmit={formik.handleSubmit}>
          <FormField formik={formik} label="Name" name="name" />
          <FormField formik={formik} label="Url" name="url" />
          <LogoFields formik={formik} />

          <div className="form-grid">
            <FormField formik={formik} label="Card number" name="cardNumber" />
            <FormField formik={formik} label="Valid thru" name="validThru" />
            <FormField formik={formik} label="CVV" name="cvv" />
            <FormField formik={formik} label="Balance" name="balance" type="number" />
          </div>

          <div className="form-grid two">
            <FormField formik={formik} label="Assigned to" name="assignedTo" />
            <FormField formik={formik} label="Email" name="email" type="email" />
          </div>

          <div className="form-grid two">
            <FormField
              formik={formik}
              label="Last transaction"
              name="lastTransaction"
              type="date"
            />
            <FormField formik={formik} label="End date" name="endDate" type="date" />
          </div>

          <div className="form-grid two">
            <FormField formik={formik} label="Total used" name="amount" type="number" />
            <div className="field">
              <Label>Status</Label>
              <Select
                value={formik.values.status}
                onValueChange={(value) => formik.setFieldValue("status", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="done">Done</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">{mode === "edit" ? "Save" : "Add card"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function FormField({ formik, label, name, type = "text" }) {
  const error = formik.touched[name] && formik.errors[name]

  return (
    <div className="field">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        value={formik.values[name]}
        onBlur={formik.handleBlur}
        onChange={formik.handleChange}
      />
      {error && <span className="field-error">{formik.errors[name]}</span>}
    </div>
  )
}

function LogoFields({ formik }) {
  const logoUrl = String(formik.values.logoUrl || "").trim()
  const logoImage = formik.values.logoFile || logoUrl
  const showPreview = logoImage && isImageValueReady(logoImage)

  const handleFileChange = (event) => {
    const file = event.target.files[0]

    if (!file) return

    const reader = new FileReader()

    reader.onload = () => {
      formik.setFieldValue("logoFile", reader.result)
    }

    reader.readAsDataURL(file)
  }

  return (
    <div className="logo-fields">
      <FormField formik={formik} label="Logo URL" name="logoUrl" />
      <div className="field">
        <Label htmlFor="logoFile">Logo file</Label>
        <Input
          id="logoFile"
          name="logoFile"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
        />
      </div>
      {showPreview && (
        <div className="logo-preview">
          <ServiceLogo
            image={logoImage}
            type={formik.values.logo}
            name={formik.values.name}
          />
          {formik.values.logoFile && (
            <Button
              type="button"
              variant="outline"
              onClick={() => formik.setFieldValue("logoFile", "")}
            >
              Remove file
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

function InfoDialog({
  card,
  open,
  numberVisible,
  onOpenChange,
  onToggleNumber,
}) {
  if (!card) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="info-dialog">
        <DialogHeader>
          <DialogTitle>Card info</DialogTitle>
          <DialogDescription>{card.name} local storage details.</DialogDescription>
        </DialogHeader>

        <div className="info-preview">
          <ServiceLogo
            image={card.logoFile || card.logoUrl}
            type={card.logo}
            name={card.name}
          />
          <div>
            <strong>{card.name}</strong>
            <span>{card.url}</span>
          </div>
        </div>

        <div className="info-list">
          <InfoLine label="Assigned to" value={card.assignedTo} />
          <InfoLine label="Email" value={card.email} />
          <InfoLine label="Status" value={card.status === "done" ? "Done" : "Pending"} />
          <InfoLine label="Total used" value={formatMoney(card.amount)} />
          <InfoLine label="End date" value={formatDate(card.endDate)} />
          <div className="info-line">
            <span>Card number</span>
            <div className="card-number-reveal">
              <strong>
                {numberVisible
                  ? formatCardNumber(card.cardNumber)
                  : maskCardNumber(card.cardNumber)}
              </strong>
              <Button
                size="icon"
                type="button"
                variant="ghost"
                onClick={onToggleNumber}
              >
                {numberVisible ? <EyeOff /> : <Eye />}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function InfoLine({ label, value }) {
  return (
    <div className="info-line">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

export default App
