'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { ChevronDown, Menu, X, ArrowUpRight, ArrowRight } from 'lucide-react'
import { Brand } from './Brand'
import { choices, platforms } from '@/lib/options'

const links = [
  ['Engagements', '/engagements'],
  ['Work', '/work'],
  ['Ventures', '/ventures'],
  ['About', '/about'],
]
export function Header() {
  const path = usePathname()
  const [mobile, setMobile] = useState(false)
  const [drop, setDrop] = useState(false)
  const header = useRef<HTMLElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  function close() {
    setDrop(false)
    setMobile(false)
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) close()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    const wide = window.matchMedia('(min-width: 981px)')
    wide.addEventListener('change', close)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      wide.removeEventListener('change', close)
    }
  }, [])
  // Tapping a button in mobile WebKit can leave keyboard focus on the document.
  useEffect(() => {
    if (!drop && !mobile) return
    function dismiss(e: KeyboardEvent) {
      if (e.key !== 'Escape') return
      if (drop) {
        setDrop(false)
        button.current?.focus()
      } else {
        close()
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', dismiss)
    return () => document.removeEventListener('keydown', dismiss)
  }, [drop, mobile])
  return (
    <header
      className="masthead"
      ref={header}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) close()
      }}
    >
      <div className="wrap topbar">
        <Brand />
        <button
          ref={toggle}
          className="menu-button"
          aria-controls="site-nav"
          aria-expanded={mobile}
          onClick={() => {
            setMobile(!mobile)
            setDrop(false)
          }}
        >
          {mobile ? 'Close' : 'Menu'}
          {mobile ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="site-nav" className={mobile ? 'primary open' : 'primary'}>
          <div className="nav-links">
            <div
              className="practice-nav"
              onBlur={(e) => {
                if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setDrop(false)
              }}
            >
              <button
                className={path.startsWith('/services') ? 'selected' : ''}
                ref={button}
                aria-expanded={drop}
                aria-controls="practice-links"
                onClick={() => setDrop(!drop)}
              >
                Practices
                <ChevronDown size={15} />
              </button>
              <div hidden={!drop} id="practice-links">
                <Link href="/services">
                  All practices
                  <ArrowRight size={17} />
                </Link>
                {choices.map((k) => (
                  <Link key={k} href={'/services/' + k}>
                    {platforms[k]}
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
              </div>
            </div>
            {links.map(([name, url]) => (
              <Link key={url} href={url} aria-current={path === url ? 'page' : undefined}>
                {name}
              </Link>
            ))}
          </div>
          <Link href="/consultation" className="header-contact">
            Get in touch <ArrowUpRight size={18} />
          </Link>
        </nav>
      </div>
    </header>
  )
}
