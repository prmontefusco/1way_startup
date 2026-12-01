type TitanIdentityProps = { name: string; className?: string }

/** Assinaturas da família Titan com o emblema original compartilhado. */
export function TitanIdentity({ name, className = '' }: TitanIdentityProps) {
  return (
    <div className={`titan-identity ${className}`}>
      <img src="/images/titan-emblem-transparent.png" alt="" width="1254" height="1254" />
      <div>
        <strong>TITAN</strong>
        <span>{name}</span>
      </div>
    </div>
  )
}
