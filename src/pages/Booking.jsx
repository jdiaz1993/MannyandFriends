import Button from '../components/Button'
import { bookingConfig } from '../lib/bookingConfig'
import BookingInternal from './BookingInternal'

const bathIncludes = [
  'Double rinse for sensitive skin',
  'Nail cut and filing',
  'Teeth brushing',
  'Ear cleaning',
  'By request: Oat bath and gland expressing',
]

const priceSections = [
  {
    title: 'Dog Grooming',
    cards: [
      {
        name: 'Bath Only',
        accent: 'pink',
        description: bathIncludes,
        tiers: [
          { size: 'Extra Small', weight: '', price: '$35 to $55' },
          { size: 'Small', weight: '', price: '$40 to $65' },
          { size: 'Medium', weight: '', price: '$45 to $65' },
          { size: 'Large', weight: '', price: '$55 to $80' },
          { size: 'Extra Large', weight: '', price: '$75 to $100' },
        ],
      },
      {
        name: 'Bath and Tidy Up',
        accent: 'blue',
        description: ['All bath services listed', 'Face trim', 'Sanitary trim'],
        tiers: [
          { size: 'Extra Small', weight: '', price: '$50 to $70' },
          { size: 'Small', weight: '', price: '$55 to $75' },
          { size: 'Medium', weight: '', price: '$60 to $80' },
          { size: 'Large', weight: '', price: '$70 to $95' },
          { size: 'Extra Large', weight: '', price: '$90 to $115' },
        ],
      },
      {
        name: 'Full Groom',
        accent: 'yellow',
        description: ['All bath services listed', 'All clean-up services listed'],
        tiers: [
          { size: 'Extra Small', weight: '', price: '$65 to $80' },
          { size: 'Small', weight: '', price: '$75 to $95' },
          { size: 'Medium', weight: '', price: '$95 to $125' },
          { size: 'Large', weight: '', price: '$125 to $175' },
          { size: 'Extra Large', weight: '', price: '$160 to $225' },
        ],
      },
    ],
  },
  {
    title: 'Cat Grooming',
    cards: [
      {
        name: 'Bath Only',
        accent: 'pink',
        description: bathIncludes,
        tiers: [
          { size: 'Small', weight: '', price: '$85 to $140' },
          { size: 'Medium', weight: '', price: '$95 to $150' },
        ],
      },
      {
        name: 'Full Groom',
        accent: 'yellow',
        description: ['All bath services listed', 'Full hair cut'],
        tiers: [
          { size: 'Small', weight: '', price: '$95 to $125' },
          { size: 'Medium', weight: '', price: '$140 to $175' },
        ],
      },
    ],
  },
]

const addOns = [
  {
    name: 'Dematting',
    description: 'Depending on thoroughness of knots, this can be a demanding process.',
    price: '$25 / 30 mins',
  },
  {
    name: 'Parents to Join',
    description: 'Parents are welcome to stay to comfort their pet during the grooming process.',
    price: '$25 / 30 mins',
  },
  {
    name: 'Additional Time',
    description: 'For pets who need extra care, calming time, or additional handling support.',
    price: '$25 / 10 mins',
  },
]

function ExternalBooking() {
  return (
    <section className="page-section booking-page">
      <div className="section-heading">
        <p className="eyebrow">Appointments</p>
        <h1>Book a Grooming Visit</h1>
        <p>
          Review services and pricing below, then book your appointment with Manny at Woof Gang Bakery
          &amp; Grooming.
        </p>
      </div>

      <section className="price-list" aria-labelledby="price-list-heading">
        <div className="section-heading">
          <p className="eyebrow">Service Price List</p>
          <h2 id="price-list-heading">Pick Your Pup&apos;s Glow-Up</h2>
          <p>Prices vary by size, weight, coat condition, and grooming needs.</p>
        </div>

        {priceSections.map((section) => (
          <div className="price-section" key={section.title}>
            <h3 className="price-section-title">{section.title}</h3>
            <div className="price-grid">
              {section.cards.map((card) => (
                <article className={`price-card sticker-card price-${card.accent}`} key={card.name}>
                  <span className="price-sparkle" aria-hidden="true">
                    ✦
                  </span>
                  <h3>{card.name}</h3>
                  <ul className="price-description">
                    {card.description.map((item) => (
                      <li key={`${card.name}-${item}`}>{item}</li>
                    ))}
                  </ul>
                  <div className="price-tiers">
                    {card.tiers.map((tier) => (
                      <p key={`${section.title}-${card.name}-${tier.size}`}>
                        <span>
                          <strong>{tier.size}</strong>
                          {tier.weight && <small>{tier.weight}</small>}
                        </span>
                        <b>{tier.price}</b>
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}

        <div className="price-section">
          <h3 className="price-section-title">Add Ons</h3>
          <div className="price-grid add-on-grid">
            {addOns.map((addOn) => (
              <article className="price-card add-on-card sticker-card price-cream" key={addOn.name}>
                <span className="price-sparkle" aria-hidden="true">
                  ✦
                </span>
                <h3>{addOn.name}</h3>
                <p className="add-on-description">{addOn.description}</p>
                <b className="add-on-price">{addOn.price}</b>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="form-card sticker-card external-booking-card">
        <h2>Ready to book?</h2>
        <p>
          Click below to choose a date and time with Manny through Woof Gang Bakery &amp; Grooming.
        </p>
        <Button href={bookingConfig.externalBookingUrl}>Book Now</Button>
      </div>
    </section>
  )
}

function Booking() {
  if (bookingConfig.useExternalBooking) {
    return <ExternalBooking />
  }

  return <BookingInternal />
}

export default Booking
