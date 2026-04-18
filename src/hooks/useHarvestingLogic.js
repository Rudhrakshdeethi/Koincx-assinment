import { useMemo } from "react";

export const useHarvestingLogic = (initialGains, holdings, selectedIds) => {
  return useMemo(() => {
    if (!initialGains || !holdings || !initialGains.stcg) {
      return {
        after: null,
        postRealized: 0,
        preRealized: 0,
        savings: 0,
      };
    }

    const after = JSON.parse(JSON.stringify(initialGains));

    const selectedAssets = holdings.filter((each) => {
      const uniqueId = `${each.coin}-${each.coinName}`;
      return selectedIds.has(uniqueId);
    });

    selectedAssets.forEach((asset) => {
      if (asset.stcg.gain > 0) after.stcg.profits += asset.stcg.gain;
      else after.stcg.losses += Math.abs(asset.stcg.gain);

      if (asset.ltcg.gain > 0) after.ltcg.profits += asset.ltcg.gain;
      else after.ltcg.losses += Math.abs(asset.ltcg.gain);
    });

    const calcRealized = (g) =>
      g.stcg.profits - g.stcg.losses + (g.ltcg.profits - g.ltcg.losses);

    const preRealized = calcRealized(initialGains);
    const postRealized = calcRealized(after);

    return {
      after,
      postRealized,
      preRealized,
      savings: preRealized > postRealized ? preRealized - postRealized : 0,
    };
  }, [initialGains, holdings, selectedIds]);
};

export default useHarvestingLogic;
