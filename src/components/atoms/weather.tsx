import { getWeather } from "@/api/weather.api";
import { Loading } from "@/components/molecules/loading";
import styled from "@emotion/styled";
import { useQuery } from "@tanstack/react-query";
import { useHydrated } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

const SpeechBubble = styled.div`
  position: relative;
  color: var(--color-black);
  background-color: var(--color-yellow200);
  padding: 1rem;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 4px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  font-weight: 600;

  &::after {
    content: "";
    position: absolute;
    bottom: -5px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
    width: 10px;
    height: 10px;
    color: var(--color-black);
    background-color: var(--color-yellow200);
    box-shadow: 2px 2px 2px rgba(0, 0, 0, 0.1);
  }

  img {
    height: 40px;
    width: auto;
    flex-shrink: 0;
  }
`;

export const Weather = () => {
  const fetchWeather = useServerFn(getWeather);

  const hydrated = useHydrated();

  const { data, isLoading } = useQuery({
    queryKey: ["weather"],
    queryFn: fetchWeather,
    refetchOnMount: false,
    refetchOnWindowFocus: true,
    enabled: hydrated,
  });

  if (!hydrated || isLoading) {
    return <Loading />;
  }

  if (!data || !data.current) {
    return null;
  }

  return (
    <SpeechBubble>
      {data.current.condition?.icon ? (
        <img src={data.current.condition?.icon} alt="" />
      ) : null}

      <p>
        {data.current.temp_c}°C - {data.current.condition?.text}
      </p>
    </SpeechBubble>
  );
};
