import type { BaseEditionData, ExpansionLayer, ResolvedGuideData } from './types'

export function resolveGuideData(
  base: BaseEditionData,
  activeExpansions: readonly ExpansionLayer[],
): ResolvedGuideData {
  let boardRegions = [...base.boardRegions]
  let boardSpaces = [...base.boardSpaces]
  const combatUnitTypes = [...base.combatUnitTypes]
  const officialNotes = [...base.leaders.officialNotes]
  const strategyTips = [...base.strategyTips]
  const glossaryFaq = [...base.glossaryFaq]
  const activeExpansionIds: string[] = []
  const activeLabels: string[] = [base.labelPt]

  for (const expansion of activeExpansions) {
    activeExpansionIds.push(expansion.id)
    activeLabels.push(expansion.labelPt)

    if (expansion.addsRegions?.length) {
      boardRegions = [...boardRegions, ...expansion.addsRegions]
    }

    if (expansion.removeSpaceIds?.length) {
      const toRemove = new Set(expansion.removeSpaceIds)
      boardSpaces = boardSpaces.filter((s) => !toRemove.has(s.id))
    }

    if (expansion.spacePatches?.length) {
      const patches = new Map(expansion.spacePatches.map((p) => [p.replacesSpaceId, p.space]))
      boardSpaces = boardSpaces.map((space) => patches.get(space.id) ?? space)
    }

    if (expansion.addsSpaces?.length) {
      boardSpaces = [...boardSpaces, ...expansion.addsSpaces]
    }

    if (expansion.addsCombatUnitTypes?.length) {
      combatUnitTypes.push(...expansion.addsCombatUnitTypes)
    }

    if (expansion.addsLeaders?.length) {
      officialNotes.push(...expansion.addsLeaders)
    }

    if (expansion.addsStrategyTips?.length) {
      strategyTips.push(...expansion.addsStrategyTips)
    }

    if (expansion.addsGlossaryFaq?.length) {
      glossaryFaq.push(...expansion.addsGlossaryFaq)
    }
  }

  return {
    activeExpansionIds,
    activeLabels,
    boardImage: base.boardImage,
    allianceTokensImage: base.allianceTokensImage,
    mentatImage: base.mentatImage,
    overview: base.overview,
    cardAnatomy: base.cardAnatomy,
    boardRegions,
    boardSpaces,
    factions: [...base.factions],
    phases: [...base.phases],
    tiebreakers: [...base.tiebreakers],
    combatUnitTypes,
    combatPresets: [...base.combatPresets],
    intrigueImage: base.intrigueImage,
    intrigueTypes: [...base.intrigueTypes],
    leaders: {
      anatomyImage: base.leaders.anatomyImage,
      anatomyExplanation: base.leaders.anatomyExplanation,
      recommendedBeginners: [...base.leaders.recommendedBeginners],
      officialNotes,
    },
    strategyTips,
    glossaryFaq,
    simulatedRound: [...base.simulatedRound],
  }
}
