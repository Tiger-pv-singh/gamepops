export function GamePopLogo({ size = 44 }: { size?: number }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/game-pop-logo.jpg`}
      alt="Game Pop logo"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        objectFit: 'cover',
        border: '2px solid #f5b3cb',
        backgroundColor: '#ffffff',
        flexShrink: 0,
      }}
    />
  );
}
