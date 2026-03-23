// draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={`draggable-node ${type} inline-flex flex-col items-center justify-center rounded-md px-3 py-2 bg-transparent text-slate-100 border border-slate-700`} 
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        onClick={(e) => e.stopPropagation()}
        draggable
        style={{ cursor: 'pointer' }}
      >
          <span className="label">{label}</span>
          <span className="type">{type}</span>
      </div>
    );
  };
