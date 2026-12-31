import { Intro } from '@/components/Frame'
export default function Missing() {
  return (
    <Intro
      page="Error 404"
      title="We can’t find that page."
      path="/404"
      href="/"
      action="Return home"
      blurb="The link may have changed. Explore Qonic Systems from the homepage."
    />
  )
}
