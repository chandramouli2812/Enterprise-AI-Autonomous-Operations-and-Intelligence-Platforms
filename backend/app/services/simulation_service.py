import random

class SimulationService:
    def __init__(self):
        self.scenario_map = {
            "sudden_traffic_spike": {
                "summary": "Traffic surge increases operational demand across Region A.",
                "cost": 18,
                "failure_risk": 22,
                "resource_change": 14,
                "efficiency": -9,
            },
            "facility_shutdown": {
                "summary": "Planned facility shutdown shifts capacity to adjacent sites.",
                "cost": 12,
                "failure_risk": 9,
                "resource_change": -18,
                "efficiency": 11,
            },
            "extreme_weather": {
                "summary": "Severe weather impacts cooling and power load across multiple facilities.",
                "cost": 24,
                "failure_risk": 28,
                "resource_change": 20,
                "efficiency": -14,
            },
            "device_failure": {
                "summary": "Device group failure causes rerouting and emergency maintenance planning.",
                "cost": 16,
                "failure_risk": 31,
                "resource_change": 10,
                "efficiency": -12,
            },
            "workforce_reduction": {
                "summary": "Reduced workforce availability lowers throughput and increases response times.",
                "cost": 9,
                "failure_risk": 13,
                "resource_change": -12,
                "efficiency": -7,
            },
            "demand_surge": {
                "summary": "A demand surge creates capacity pressure and rapid optimization requirements.",
                "cost": 21,
                "failure_risk": 26,
                "resource_change": 17,
                "efficiency": -11,
            },
            "supply_chain_delay": {
                "summary": "Supply chain disruption changes inventory and scheduling priorities.",
                "cost": 13,
                "failure_risk": 18,
                "resource_change": -7,
                "efficiency": 5,
            },
        }

    def simulate(self, scenario: str, horizon: str = "24h"):
        if scenario not in self.scenario_map:
            scenario = "demand_surge"

        template = self.scenario_map[scenario]
        variation = random.uniform(0.95, 1.08)

        return {
            "scenario": scenario,
            "horizon": horizon,
            "summary": template["summary"],
            "estimated_cost_change": f"{round(template['cost'] * variation)}%",
            "failure_probability": f"{round(min(98, template['failure_risk'] * variation))}%",
            "resource_consumption_change": f"{round(template['resource_change'] * variation)}%",
            "expected_efficiency_shift": f"{round(template['efficiency'] * variation)}%",
            "recommendation": "Run adaptive load balancing and schedule predictive maintenance ahead of the critical period.",
        }
