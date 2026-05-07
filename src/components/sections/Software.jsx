import { CalendarCheck, FileText, Users } from 'lucide-react'

const items = [
  {
    icon: FileText,
    title: 'Online Billing, Invoicing, & Contracts',
    text: 'Simple and secure control of your organization financial and legal transactions.',
  },
  {
    icon: CalendarCheck,
    title: 'Easy Scheduling & Attendance Tracking',
    text: 'Schedule and reserve classrooms at one campus or multiple campuses. Keep detailed records of student attendance.',
  },
  {
    icon: Users,
    title: 'Customer Tracking',
    text: 'Automate and track emails to individuals or groups. Skilline built-in system helps organize your organization.',
  },
]

export default function Software() {
  return (
    <section className="section">
      <div className="section-title">
        <h2>
          All-In-One <span>Cloud Software.</span>
        </h2>
        <p>TOTC is one powerful online software suite that combines all the tools needed to run a successful school or office.</p>
      </div>
      <div className="service-grid">
        {items.map((item) => {
          const Icon = item.icon

          return (
            <article className="service-card" key={item.title}>
              <div className="service-icon">
                <Icon size={30} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
