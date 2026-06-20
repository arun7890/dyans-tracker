export const calculateStats = (quitDateStr, cigarettesPerDay, costPerPack, cigarettesPerPack) => {
  if (!quitDateStr) return null;

  const quitDate = new Date(quitDateStr);
  const now = new Date();
  
  const msPassed = now - quitDate;
  if (msPassed < 0) return null;

  const secondsPassed = Math.floor(msPassed / 1000);
  const minutesPassed = Math.floor(secondsPassed / 60);
  const hoursPassed = Math.floor(minutesPassed / 60);
  const daysPassed = Math.floor(hoursPassed / 24);

  const exactDays = daysPassed;
  const exactHours = hoursPassed % 24;
  const exactMinutes = minutesPassed % 60;
  const exactSeconds = secondsPassed % 60;

  // Stats calculations
  const totalDaysPassedFloat = msPassed / (1000 * 60 * 60 * 24);
  const cigsNotSmoked = Math.floor(totalDaysPassedFloat * cigarettesPerDay);
  
  const costPerCig = costPerPack / cigarettesPerPack;
  const moneySaved = (cigsNotSmoked * costPerCig).toFixed(2);

  // Time saved (assuming 10 mins per cigarette)
  const totalMinutesSaved = cigsNotSmoked * 10;
  const timeSavedHours = Math.floor(totalMinutesSaved / 60);
  const timeSavedMinutes = totalMinutesSaved % 60;

  // Life gained (assuming 11 mins of life regained per cigarette not smoked, standard statistic)
  const lifeGainedMinutes = cigsNotSmoked * 11;
  const lifeGainedDays = Math.floor(lifeGainedMinutes / (60 * 24));

  return {
    exactDays,
    exactHours,
    exactMinutes,
    exactSeconds,
    daysPassed,
    cigsNotSmoked,
    moneySaved,
    timeSavedHours,
    timeSavedMinutes,
    lifeGainedDays
  };
};
