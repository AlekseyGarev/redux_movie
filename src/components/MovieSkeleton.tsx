export default function MovieSkeleton() {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', width: '100%' }}>
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            style={{
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              padding: '1rem',
              background: '#f9f9f9',
              animation: 'pulse 1.5s infinite ease-in-out',
            }}
          >
            <div style={{ width: '100%', height: '280px', backgroundColor: '#e0e0e0', borderRadius: '4px' }} />
            <div style={{ width: '80%', height: '20px', backgroundColor: '#e0e0e0', marginTop: '0.8rem', borderRadius: '4px' }} />
            <div style={{ width: '40%', height: '16px', backgroundColor: '#e0e0e0', marginTop: '0.4rem', borderRadius: '4px' }} />
          </div>
        ))}
      </div>
    );
  }