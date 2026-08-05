import pipelineDiagram from '../../pipeline_diagram.png';

export function ATLASBeam() {
  return (
    <div className="flex justify-center items-center w-full max-w-4xl mx-auto py-2 px-2">
      <img
        src={pipelineDiagram}
        alt="ThreatAtlas Intelligence Engine Pipeline Diagram"
        className="w-full h-auto object-contain"
      />
    </div>
  );
}
