import { useState, useEffect } from 'react'

// Hook personnalisé qui retarde la mise à jour d'une valeur : elle n'est
// répercutée que si "value" reste stable pendant la durée du délai
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    // On programme la mise à jour de la valeur après le délai
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    // Nettoyage : si "value" change avant la fin du délai (l'utilisateur
    // continue de taper), on annule le timer précédent pour ne jamais
    // appliquer une valeur devenue obsolète
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}
