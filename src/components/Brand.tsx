import Link from 'next/link'
import Image from 'next/image'
export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Qonic Systems home">
      <Image unoptimized src="/brand/logo.svg" width="38" height="40" alt="" />
      <span>
        Qonic<span> Systems</span>
      </span>
    </Link>
  )
}
