import React, { useState, useEffect } from 'react';
import { useAnimals } from '../hooks/useAnimals';
import { useNavigate, useParams } from 'react-router-dom';

const TierBearbeiten = () => {
    const { animals, updateAnimal } = useAnimals();
    const navigate = useNavigate();
    const { id } = useParams();

    const [formData, setFormData] = useState({
        ohrmarke: '',
        name: '',
        art: 'Schaf',
        geschlecht: 'Weiblich',
        istZuchtbock: false,
        rasse: '',
        geburtsdatum: '',
        vaterId: '',
        status: 'Aktiv',
        bemerkungen: ''
    });

    const [loading, setLoading] = useState(true);

    const maennlicheTiere = animals.filter(a => a.geschlecht === 'Männlich' && a.id !== id);
    const zuchtboecke = maennlicheTiere.filter(a => a.istZuchtbock);
    const weitereMaennliche = maennlicheTiere.filter(a => !a.istZuchtbock);

    const formatVaterLabel = (t, isZuchtbock = false) => {
        const prefix = isZuchtbock ? '★ ' : '';
        const namePart = t.name ? ` (${t.name})` : '';
        const statusPart = t.status && t.status !== 'Aktiv' ? ` [${t.status}]` : '';
        return `${prefix}${t.ohrmarke}${namePart} - ${t.art}${statusPart}`;
    };

    useEffect(() => {
        if (animals.length > 0) {
            const animalToEdit = animals.find(a => a.id === id);
            if (animalToEdit) {
                setFormData({
                    ohrmarke: animalToEdit.ohrmarke || '',
                    name: animalToEdit.name || '',
                    art: animalToEdit.art || 'Schaf',
                    geschlecht: animalToEdit.geschlecht || 'Weiblich',
                    istZuchtbock: Boolean(animalToEdit.istZuchtbock),
                    rasse: animalToEdit.rasse || '',
                    geburtsdatum: animalToEdit.geburtsdatum || '',
                    vaterId: animalToEdit.vaterId || '',
                    status: animalToEdit.status || 'Aktiv',
                    bemerkungen: animalToEdit.bemerkungen || ''
                });
            } else {
                alert("Tier nicht gefunden.");
                navigate('/bestand');
            }
            setLoading(false);
        }
    }, [animals, id, navigate]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setFormData(prev => ({ ...prev, [name]: checked }));
            return;
        }
        if (name === 'geschlecht' && value !== 'Männlich') {
            setFormData(prev => ({ ...prev, geschlecht: value, istZuchtbock: false }));
            return;
        }
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.ohrmarke) {
            alert("Ohrmarke ist ein Pflichtfeld.");
            return;
        }

        await updateAnimal(id, formData);
        navigate('/bestand');
    };

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '2rem' }}>Lade Tierdaten...</div>;
    }

    const inputStyle = {
        width: '100%',
        padding: '0.75rem',
        borderRadius: 'var(--radius)',
        border: '1px solid var(--border)',
        background: 'var(--background)',
        fontFamily: 'inherit',
        fontSize: '0.875rem'
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '0.5rem',
        fontWeight: '500',
        fontSize: '0.875rem',
        color: 'var(--text-muted)'
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '1.5rem' }}>Tier bearbeiten</h1>

            <div className="card">
                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>

                        <div>
                            <label style={labelStyle}>Ohrmarke *</label>
                            <input
                                type="text"
                                name="ohrmarke"
                                value={formData.ohrmarke}
                                onChange={handleChange}
                                style={inputStyle}
                                required
                            />
                        </div>

                        <div>
                            <label style={labelStyle}>Name (Optional)</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                style={inputStyle}
                            />
                        </div>

                        <div>
                            <label style={labelStyle}>Art</label>
                            <select name="art" value={formData.art} onChange={handleChange} style={inputStyle}>
                                <option value="Schaf">Schaf</option>
                                <option value="Ziege">Ziege</option>
                            </select>
                        </div>

                        <div>
                            <label style={labelStyle}>Geschlecht</label>
                            <select name="geschlecht" value={formData.geschlecht} onChange={handleChange} style={inputStyle}>
                                <option value="Weiblich">Weiblich</option>
                                <option value="Männlich">Männlich</option>
                            </select>
                            {formData.geschlecht === 'Männlich' && (
                                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', fontSize: '0.875rem', cursor: 'pointer', color: 'var(--primary-hover)', fontWeight: 500 }}>
                                    <input
                                        type="checkbox"
                                        name="istZuchtbock"
                                        checked={formData.istZuchtbock}
                                        onChange={handleChange}
                                    />
                                    Als Zuchtbock markieren
                                </label>
                            )}
                        </div>

                        <div>
                            <label style={labelStyle}>Rasse</label>
                            <input
                                type="text"
                                name="rasse"
                                value={formData.rasse}
                                onChange={handleChange}
                                style={inputStyle}
                            />
                        </div>

                        <div>
                            <label style={labelStyle}>Geburtsdatum</label>
                            <input
                                type="date"
                                name="geburtsdatum"
                                value={formData.geburtsdatum}
                                onChange={handleChange}
                                style={inputStyle}
                            />
                        </div>

                        <div>
                            <label style={labelStyle}>Status</label>
                            <select name="status" value={formData.status} onChange={handleChange} style={inputStyle}>
                                <option value="Aktiv">Aktiv</option>
                                <option value="Verkauft">Verkauft</option>
                                <option value="Verstorben">Verstorben</option>
                            </select>
                        </div>

                        <div>
                            <label style={labelStyle}>Vatertier (Optional)</label>
                            <select name="vaterId" value={formData.vaterId} onChange={handleChange} style={inputStyle}>
                                <option value="">Unbekannt / Nicht in Liste</option>
                                {zuchtboecke.length > 0 && (
                                    <optgroup label="★ Zuchtböcke">
                                        {zuchtboecke.map(t => (
                                            <option key={t.id} value={t.id}>{formatVaterLabel(t, true)}</option>
                                        ))}
                                    </optgroup>
                                )}
                                {weitereMaennliche.length > 0 && (
                                    <optgroup label={zuchtboecke.length > 0 ? 'Weitere männliche Tiere' : 'Männliche Tiere'}>
                                        {weitereMaennliche.map(t => (
                                            <option key={t.id} value={t.id}>{formatVaterLabel(t, false)}</option>
                                        ))}
                                    </optgroup>
                                )}
                            </select>
                        </div>

                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={labelStyle}>Bemerkungen</label>
                        <textarea
                            name="bemerkungen"
                            value={formData.bemerkungen}
                            onChange={handleChange}
                            style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }}
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button type="button" onClick={() => navigate(-1)} className="btn btn-secondary">
                            Abbrechen
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Änderungen speichern
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TierBearbeiten;
