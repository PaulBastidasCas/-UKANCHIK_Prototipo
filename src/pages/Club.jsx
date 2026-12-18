import { useState } from 'react'
import { IconCup, IconStar } from '../components/Icons'
import QrCode from '../components/QrCode'
import { useStore } from '../context/StoreContext'
import { CLUB, levelFor } from '../data/config'

const fmtDate = (iso, lang) => new Date(iso).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-EC', { day: 'numeric', month: 'short' })

export default function Club() {
  const { t, L, lang, me, joinClub, registerVisit, redeem, spendVoucher, notify } = useStore()
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')

  const how = (
    <div className="how-grid">
      <div className="how"><IconCup /><h3>{t('club_how1_t')}</h3><p>{t('club_how1')}</p></div>
      <div className="how"><IconStar /><h3>{t('club_how2_t')}</h3><p>{t('club_how2')}</p></div>
      <div className="how">
        <span className="lv-dots"><i /><i /><i /></span>
        <h3>{t('club_how3_t')}</h3>
        <p>{t('club_how3')}</p>
      </div>
    </div>
  )

  if (!me)
    return (
      <section className="wrap page">
        <header className="page-head">
          <h1>{t('club_title')}</h1>
          <p className="lead">{t('club_text')}</p>
        </header>
        {how}
        <form
          className="card join-card"
          onSubmit={(e) => {
            e.preventDefault()
            if (name.trim()) joinClub(name.trim(), contact.trim())
          }}
        >
          <div>
            <h2>{t('club_join_t')}</h2>
            <p className="muted">{t('club_join_d')}</p>
          </div>
          <div className="form-grid">
            <input className="input" placeholder={t('name')} value={name} onChange={(e) => setName(e.target.value)} required />
            <input className="input" placeholder={`${t('phone')} / ${t('email')}`} value={contact} onChange={(e) => setContact(e.target.value)} />
          </div>
          <button className="btn" type="submit">{t('club_join')}</button>
        </form>
      </section>
    )

  const lv = levelFor(me.lifetime)
  const left = CLUB.stampsForFree - me.stamps
  const progress = lv.next ? ((me.lifetime - lv.min) / (lv.next.min - lv.min)) * 100 : 100
  const lvName = (id) => t(`lv_${id}`)

  return (
    <section className="wrap page">
      <header className="page-head">
        <h1>{t('club_title')}</h1>
        <p className="lead">{t('club_text')}</p>
      </header>

      <div className="club-top">
        <div className="member-card">
          <div className="member-head">
            <div>
              <small>{t('club_title')}</small>
              <h2>{me.name}</h2>
              <span className={`level-pill lv-${lv.id}`}>{t('level')}: {lvName(lv.id)}</span>
            </div>
            <img src="/favicon.png" alt="" className="member-logo" />
          </div>
          <div className="member-qr">
            <QrCode value={me.code} size={132} />
            <div>
              <small>{t('member_code')}</small>
              <p className="code">{me.code}</p>
              <p className="muted small">{t('show_barista')}</p>
            </div>
          </div>
        </div>

        <div className="card stats-card">
          <div className="stat-block">
            <div className="row between">
              <h3>{t('stamps')}</h3>
              <span className="muted small">{me.stamps} / {CLUB.stampsForFree}</span>
            </div>
            <div className="stamps">
              {Array.from({ length: CLUB.stampsForFree }).map((_, i) => (
                <span key={i} className={i < me.stamps ? 'on' : ''}><IconCup width={18} height={18} /></span>
              ))}
            </div>
            <p className="small">{me.vouchers.includes('free') ? t('stamps_full') : t('stamps_left', { n: left })}</p>
          </div>
          <div className="stat-block">
            <div className="row between">
              <h3>{t('points')}</h3>
              <span className="points">{me.points}</span>
            </div>
            <div className="bar"><span style={{ width: `${Math.min(100, progress)}%` }} /></div>
            <p className="small muted">
              {lv.next ? t('lv_next', { n: lv.next.min - me.lifetime, lv: lvName(lv.next.id) }) : t('lv_top')}
              {lv.discount > 0 && ` · ${t('lv_disc', { n: lv.discount * 100 })}`}
            </p>
          </div>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => {
              registerVisit(me.code, 3.5)
              notify(t('p_reg_ok', { name: me.name }))
            }}
          >
            {t('simulate_visit')}
          </button>
          <p className="muted tiny">{t('simulate_hint')}</p>
        </div>
      </div>

      {me.vouchers.length > 0 && (
        <div className="section">
          <h2>{t('vouchers')}</h2>
          <div className="vouchers">
            {me.vouchers.map((v, i) => (
              <div key={i} className="voucher">
                <b>{v === 'free' ? t('voucher_free') : t(`rw_${v}`)}</b>
                <small>{me.code}</small>
                <button className="link-btn" onClick={() => spendVoucher(i)}>✓</button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="section">
        <h2>{t('rewards')}</h2>
        <div className="rewards">
          {CLUB.rewards.map((r) => (
            <div key={r.id} className="card reward">
              <b>{t(`rw_${r.id}`)}</b>
              <span className="muted small">{r.cost} {t('points').toLowerCase()}</span>
              <button
                className="btn btn-sm"
                disabled={me.points < r.cost}
                onClick={() => notify(redeem(r) ? t('redeemed') : t('not_enough'))}
              >
                {me.points < r.cost ? t('not_enough') : t('redeem')}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>{t('club_title')}</h2>
        {how}
      </div>

      {me.history.length > 0 && (
        <div className="section">
          <h2>{t('history')}</h2>
          <ul className="history">
            {me.history.map((h, i) => (
              <li key={i}>
                <span className="muted small">{fmtDate(h.date, lang)}</span>
                <span>{L(h.label)}</span>
                <b className={h.pts < 0 ? 'neg' : 'pos'}>{h.pts > 0 ? '+' : ''}{h.pts}</b>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
