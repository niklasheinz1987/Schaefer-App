import React, { useState } from 'react';
import { useAnimals } from '../hooks/useAnimals';
import { useNavigate } from 'react-router-dom';
import { Search, Trash2, Edit, Network, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';

const Bestand = () => {
    const { animals, deleteAnimal, updateAnimal } = useAnimals();
    const navigate = useNavigate();
    const [filterArt, setFilterArt] = useState('Alle');
    const [filterGeschlecht, setFilterGeschlecht] = useState('Alle');
    const [filterStatus, setFilterStatus] = useState('Aktiv');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortField, setSortField] = useState('');
    const [sortDirection, setSortDirection] = useState('asc');

    const handleSort = (field) => {
        if (sortField === field) {
            setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    const renderSortIcon = (field) => {
        if (sortField !== field) {
            return <ArrowUpDown size={14} style={{ opacity: 0.4 }} />;
        }
        return sortDirection === 'asc'
            ? <ArrowUp size={14} style={{ color: 'var(--primary)' }} />
            : <ArrowDown size={14} style={{ color: 'var(--primary)' }} />;
    };

    const filteredAnimals = animals.filter(animal => {
        const matchArt = filterArt === 'Alle' || animal.art === filterArt;
        const matchGeschlecht =
            filterGeschlecht === 'Alle' ||
            (filterGeschlecht === 'Zuchtbock'
                ? animal.geschlecht === 'Männlich' && Boolean(animal.istZuchtbock)
                : animal.geschlecht === filterGeschlecht);
        const matchStatus = filterStatus === 'Alle' || animal.status === filterStatus;
        const matchSearch = Object.values(animal).some(val =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        );
        return matchArt && matchGeschlecht && matchStatus && matchSearch;
    }).sort((a, b) => {
        if (!sortField) return 0;

        const valA = a[sortField];
        const valB = b[sortField];
        const isEmptyA = valA === undefined || valA === null || valA === '';
        const isEmptyB = valB === undefined || valB === null || valB === '';

        if (isEmptyA && isEmptyB) return 0;
        if (isEmptyA) return 1;
        if (isEmptyB) return -1;

        let comparison = 0;
        if (sortField === 'geburtsdatum') {
            const timeA = Date.parse(valA);
            const timeB = Date.parse(valB);
            if (!Number.isNaN(timeA) && !Number.isNaN(timeB)) {
                comparison = timeA - timeB;
            } else {
                comparison = String(valA).localeCompare(String(valB), 'de');
            }
        } else {
            comparison = String(valA).localeCompare(String(valB), 'de', {
                numeric: true,
                sensitivity: 'base'
            });
        }

        return sortDirection === 'asc' ? comparison : -comparison;
    });

    const sortableThStyle = {
        padding: '1rem',
        cursor: 'pointer',
        userSelect: 'none'
    };

    const thContentStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem'
    };

    const handleDelete = (id) => {
        if (window.confirm('Tier wirklich löschen?')) {
            deleteAnimal(id);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1>Tierbestand</h1>
            </div>

            <div className="card filter-bar" style={{ marginBottom: '1.5rem' }}>
                <div className="filter-search" style={{ display: 'flex', alignItems: 'center', background: 'var(--background)', padding: '0.5rem 1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                    <Search size={18} style={{ color: 'var(--text-muted)', marginRight: '0.5rem', flexShrink: 0 }} />
                    <input
                        type="text"
                        placeholder="Suchen (Ohrmarke, Name...)"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.875rem' }}
                    />
                </div>

                <select
                    value={filterArt}
                    onChange={(e) => setFilterArt(e.target.value)}
                    style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--surface)' }}
                >
                    <option value="Alle">Alle Arten</option>
                    <option value="Schaf">Schafe</option>
                    <option value="Ziege">Ziegen</option>
                </select>

                <select
                    value={filterGeschlecht}
                    onChange={(e) => setFilterGeschlecht(e.target.value)}
                    style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--surface)' }}
                >
                    <option value="Alle">Alle Geschlechter</option>
                    <option value="Männlich">Männlich</option>
                    <option value="Zuchtbock">Nur Zuchtböcke</option>
                    <option value="Weiblich">Weiblich</option>
                </select>

                <select
                    className="filter-status"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--surface)' }}
                >
                    <option value="Alle">Alle Status</option>
                    <option value="Aktiv">Aktiv</option>
                    <option value="Verkauft">Verkauft</option>
                    <option value="Verstorben">Verstorben</option>
                </select>

                <div className="filter-sort-group">
                    <select
                        value={sortField}
                        onChange={(e) => setSortField(e.target.value)}
                        style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--surface)' }}
                    >
                        <option value="">Sortierung: Standard</option>
                        <option value="geburtsdatum">Nach Geburtsdatum</option>
                        <option value="ohrmarke">Nach Ohrmarke</option>
                        <option value="name">Nach Name</option>
                        <option value="art">Nach Art</option>
                        <option value="geschlecht">Nach Geschlecht</option>
                        <option value="rasse">Nach Rasse</option>
                        <option value="status">Nach Status</option>
                    </select>

                    <button
                        type="button"
                        onClick={() => setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'))}
                        disabled={!sortField}
                        className="btn btn-secondary"
                        title={sortDirection === 'asc' ? 'Aufsteigend sortiert (klicken für absteigend)' : 'Absteigend sortiert (klicken für aufsteigend)'}
                        style={{
                            padding: '0.5rem 0.75rem',
                            opacity: sortField ? 1 : 0.5,
                            cursor: sortField ? 'pointer' : 'not-allowed'
                        }}
                    >
                        {sortDirection === 'asc' ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                        <span>{sortDirection === 'asc' ? 'Aufsteigend' : 'Absteigend'}</span>
                    </button>
                </div>
            </div>

            <div className="card desktop-only-table" style={{ padding: 0, overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid var(--border)' }}>
                            <th style={sortableThStyle} onClick={() => handleSort('ohrmarke')}>
                                <span style={thContentStyle}>Ohrmarke {renderSortIcon('ohrmarke')}</span>
                            </th>
                            <th style={sortableThStyle} onClick={() => handleSort('name')}>
                                <span style={thContentStyle}>Name {renderSortIcon('name')}</span>
                            </th>
                            <th style={sortableThStyle} onClick={() => handleSort('art')}>
                                <span style={thContentStyle}>Art {renderSortIcon('art')}</span>
                            </th>
                            <th style={sortableThStyle} onClick={() => handleSort('geschlecht')}>
                                <span style={thContentStyle}>Geschlecht {renderSortIcon('geschlecht')}</span>
                            </th>
                            <th style={sortableThStyle} onClick={() => handleSort('rasse')}>
                                <span style={thContentStyle}>Rasse {renderSortIcon('rasse')}</span>
                            </th>
                            <th style={sortableThStyle} onClick={() => handleSort('geburtsdatum')}>
                                <span style={thContentStyle}>Geburtsdatum {renderSortIcon('geburtsdatum')}</span>
                            </th>
                            <th style={sortableThStyle} onClick={() => handleSort('status')}>
                                <span style={thContentStyle}>Status {renderSortIcon('status')}</span>
                            </th>
                            <th style={{ padding: '1rem', textAlign: 'right' }} className="no-print">Aktionen</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAnimals.length === 0 ? (
                            <tr>
                                <td colSpan="8" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                    Keine Tiere gefunden.
                                </td>
                            </tr>
                        ) : (
                            filteredAnimals.map((animal) => (
                                <tr key={animal.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>{animal.ohrmarke}</td>
                                    <td style={{ padding: '1rem' }}>{animal.name || '-'}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.5rem',
                                            borderRadius: '12px',
                                            fontSize: '0.75rem',
                                            background: animal.art === 'Schaf' ? 'var(--secondary)' : '#ffe3e6',
                                            color: animal.art === 'Schaf' ? 'var(--primary-hover)' : 'var(--danger)'
                                        }}>
                                            {animal.art}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <span>{animal.geschlecht}</span>
                                        {animal.geschlecht === 'Männlich' && animal.istZuchtbock && (
                                            <span style={{
                                                marginLeft: '0.5rem',
                                                padding: '0.15rem 0.5rem',
                                                borderRadius: '12px',
                                                fontSize: '0.7rem',
                                                fontWeight: 600,
                                                background: '#fff3cd',
                                                color: '#856404'
                                            }}>
                                                ★ Zuchtbock
                                            </span>
                                        )}
                                    </td>
                                    <td style={{ padding: '1rem' }}>{animal.rasse || '-'}</td>
                                    <td style={{ padding: '1rem' }}>{animal.geburtsdatum ? new Date(animal.geburtsdatum).toLocaleDateString('de-DE') : '-'}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <select
                                            value={animal.status}
                                            onChange={(e) => updateAnimal(animal.id, { status: e.target.value })}
                                            style={{
                                                padding: '0.25rem 0.5rem',
                                                borderRadius: 'var(--radius)',
                                                border: '1px solid var(--border)',
                                                background: 'var(--surface)',
                                                fontSize: '0.875rem',
                                                fontFamily: 'inherit'
                                            }}
                                        >
                                            <option value="Aktiv">Aktiv</option>
                                            <option value="Verkauft">Verkauft</option>
                                            <option value="Verstorben">Verstorben</option>
                                        </select>
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'right' }} className="no-print">
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <button onClick={() => navigate('/abstammung', { state: { searchTerm: animal.ohrmarke } })} className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: 'var(--radius)', cursor: 'pointer' }} title="Abstammung anzeigen">
                                                <Network size={16} />
                                            </button>
                                            <button onClick={() => navigate(`/tier-bearbeiten/${animal.id}`)} className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Bearbeiten">
                                                <Edit size={16} />
                                            </button>
                                            <button onClick={() => handleDelete(animal.id)} className="btn btn-danger" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Löschen">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="mobile-card-list">
                {filteredAnimals.length === 0 ? (
                    <div className="mobile-item-card" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 1rem' }}>
                        Keine Tiere gefunden.
                    </div>
                ) : (
                    filteredAnimals.map((animal) => (
                        <div key={animal.id} className="mobile-item-card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border)' }}>
                                <div>
                                    <div style={{ fontWeight: 600, fontSize: '1.05rem' }}>{animal.ohrmarke}</div>
                                    {animal.name && <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{animal.name}</div>}
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', justifyContent: 'flex-end' }}>
                                    <span style={{
                                        padding: '0.2rem 0.55rem',
                                        borderRadius: '12px',
                                        fontSize: '0.75rem',
                                        fontWeight: 500,
                                        background: animal.art === 'Schaf' ? 'var(--secondary)' : '#ffe3e6',
                                        color: animal.art === 'Schaf' ? 'var(--primary-hover)' : 'var(--danger)'
                                    }}>
                                        {animal.art}
                                    </span>
                                    {animal.geschlecht === 'Männlich' && animal.istZuchtbock && (
                                        <span style={{
                                            padding: '0.2rem 0.55rem',
                                            borderRadius: '12px',
                                            fontSize: '0.75rem',
                                            fontWeight: 600,
                                            background: '#fff3cd',
                                            color: '#856404'
                                        }}>
                                            ★ Zuchtbock
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem 0.75rem', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
                                <div>
                                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Geschlecht</span>
                                    <span>{animal.geschlecht}</span>
                                </div>
                                <div>
                                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Rasse</span>
                                    <span>{animal.rasse || '-'}</span>
                                </div>
                                <div>
                                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Geburtsdatum</span>
                                    <span>{animal.geburtsdatum ? new Date(animal.geburtsdatum).toLocaleDateString('de-DE') : '-'}</span>
                                </div>
                                <div>
                                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Status</span>
                                    <select
                                        value={animal.status}
                                        onChange={(e) => updateAnimal(animal.id, { status: e.target.value })}
                                        style={{
                                            width: '100%',
                                            padding: '0.25rem 0.4rem',
                                            borderRadius: 'var(--radius)',
                                            border: '1px solid var(--border)',
                                            background: 'var(--surface)',
                                            fontFamily: 'inherit'
                                        }}
                                    >
                                        <option value="Aktiv">Aktiv</option>
                                        <option value="Verkauft">Verkauft</option>
                                        <option value="Verstorben">Verstorben</option>
                                    </select>
                                </div>
                            </div>

                            <div className="no-print" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
                                <button
                                    onClick={() => navigate('/abstammung', { state: { searchTerm: animal.ohrmarke } })}
                                    className="btn btn-primary"
                                    style={{ padding: '0.5rem 0.6rem', fontSize: '0.8rem' }}
                                >
                                    <Network size={15} />
                                    <span>Abstammung</span>
                                </button>
                                <button
                                    onClick={() => navigate(`/tier-bearbeiten/${animal.id}`)}
                                    className="btn btn-secondary"
                                    style={{ padding: '0.5rem 0.6rem', fontSize: '0.8rem' }}
                                >
                                    <Edit size={15} />
                                    <span>Bearbeiten</span>
                                </button>
                                <button
                                    onClick={() => handleDelete(animal.id)}
                                    className="btn btn-danger"
                                    style={{ padding: '0.5rem 0.7rem' }}
                                    title="Löschen"
                                    aria-label="Tier löschen"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Bestand;
