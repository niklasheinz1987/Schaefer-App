import React, { useState } from 'react';
import { useAnimals } from '../hooks/useAnimals';
import { useLocation, Link } from 'react-router-dom';
import { Search, ExternalLink } from 'lucide-react';

const Abstammung = () => {
    const { animals } = useAnimals();
    const location = useLocation();
    const [searchTerm, setSearchTerm] = useState(location.state?.searchTerm || '');

    const getTier = (id) => animals.find(a => a.id === id);
    const getNachkommen = (id) => animals.filter(a => a.mutterId === id || a.vaterId === id);

    const animalLinkStyle = {
        color: 'var(--primary)',
        textDecoration: 'underline',
        textUnderlineOffset: '2px',
        fontWeight: 500
    };

    const filteredAnimals = animals.filter(animal =>
        Object.values(animal).some(val => String(val).toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div>
            <h1 style={{ marginBottom: '1.5rem' }}>Abstammung & Nachzucht</h1>

            <div className="card no-print" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', background: 'var(--background)', padding: '0.5rem 1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                    <Search size={18} style={{ color: 'var(--text-muted)', marginRight: '0.5rem' }} />
                    <input
                        type="text"
                        placeholder="Tier suchen..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.875rem' }}
                    />
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))', gap: '1rem' }}>
                {filteredAnimals.map(animal => {
                    const mutter = getTier(animal.mutterId);
                    const vater = getTier(animal.vaterId);
                    const nachkommen = getNachkommen(animal.id);

                    return (
                        <div key={animal.id} className="card" style={{ padding: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>
                                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>
                                    <Link
                                        to={`/tier-bearbeiten/${animal.id}`}
                                        title="Tierprofil öffnen"
                                        style={{ color: 'var(--primary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                                    >
                                        <span>{animal.ohrmarke} {animal.name ? `(${animal.name})` : ''}</span>
                                        <ExternalLink size={15} className="no-print" />
                                    </Link>
                                </h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                    {animal.geschlecht === 'Männlich' && animal.istZuchtbock && (
                                        <span style={{ fontSize: '0.7rem', fontWeight: 600, padding: '0.2rem 0.5rem', borderRadius: '12px', background: '#fff3cd', color: '#856404' }}>
                                            ★ Zuchtbock
                                        </span>
                                    )}
                                    <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '12px', background: 'var(--background)' }}>{animal.geschlecht}</span>
                                </div>
                            </div>

                            <div style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>
                                <p style={{ margin: '0.25rem 0', color: 'var(--text-muted)' }}>
                                    <strong>Mutter:</strong>{' '}
                                    {mutter ? (
                                        <Link to={`/tier-bearbeiten/${mutter.id}`} title="Tierprofil öffnen" style={animalLinkStyle}>
                                            {mutter.ohrmarke} {mutter.name ? `(${mutter.name})` : ''}
                                        </Link>
                                    ) : '-'}
                                </p>
                                <p style={{ margin: '0.25rem 0', color: 'var(--text-muted)' }}>
                                    <strong>Vater:</strong>{' '}
                                    {vater ? (
                                        <Link to={`/tier-bearbeiten/${vater.id}`} title="Tierprofil öffnen" style={animalLinkStyle}>
                                            {vater.ohrmarke} {vater.name ? `(${vater.name})` : ''}
                                        </Link>
                                    ) : '-'}
                                </p>
                            </div>

                            <div>
                                <h4 style={{ fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Nachkommen ({nachkommen.length})</h4>
                                {nachkommen.length > 0 ? (
                                    <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--primary)' }}>
                                        {nachkommen.map(nk => (
                                            <li key={nk.id} style={{ marginBottom: '0.25rem' }}>
                                                <Link to={`/tier-bearbeiten/${nk.id}`} title="Tierprofil öffnen" style={animalLinkStyle}>
                                                    {nk.ohrmarke} {nk.name ? `(${nk.name})` : ''} - {new Date(nk.geburtsdatum).getFullYear()}
                                                </Link>
                                                {nk.status && nk.status !== 'Aktiv' && (
                                                    <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '8px', background: 'var(--background)', color: 'var(--text-muted)' }}>
                                                        {nk.status}
                                                    </span>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p style={{ fontSize: '0.875rem', margin: 0, color: 'var(--text-muted)' }}>Keine verzeichnet.</p>
                                )}
                            </div>
                        </div>
                    );
                })}
                {filteredAnimals.length === 0 && (
                    <p style={{ color: 'var(--text-muted)' }}>Keine Tiere gefunden.</p>
                )}
            </div>
        </div>
    );
};

export default Abstammung;
