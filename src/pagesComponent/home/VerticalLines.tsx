export function VerticalLines() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[0]">
      {/* Line 1 - 20% */}
      <div 
        className="absolute top-0 h-full w-px"
        style={{
          left: '20%',
          backgroundColor: 'rgb(227, 227, 227)',
        }}
      />
      
      {/* Line 2 - 40% */}
      <div 
        className="absolute top-0 h-full w-px"
        style={{
          left: '40%',
          backgroundColor: 'rgb(227, 227, 227)',
        }}
      />
      
      {/* Line 3 - 60% */}
      <div 
        className="absolute top-0 h-full w-px"
        style={{
          left: '60%',
          backgroundColor: 'rgb(227, 227, 227)',
        }}
      />
      
      {/* Line 4 - 80% */}
      <div 
        className="absolute top-0 h-full w-px"
        style={{
          left: '80%',
          backgroundColor: 'rgb(227, 227, 227)',
        }}
      />
    </div>
  )
}
