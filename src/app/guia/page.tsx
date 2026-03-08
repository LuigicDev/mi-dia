import TopBar from '@/components/TopBar'
import GuideCard from '@/components/GuideCard'

// TopBar necesita pct pero en esta página no tenemos acceso fácil al contexto
// desde un Server Component, así que usamos un wrapper client
import GuiaClient from './GuiaClient'

export default function GuiaPage() {
  return <GuiaClient />
}
