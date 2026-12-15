---
title: "Lab FortiGate: SD-WAN, BGP e monitoramento com Zabbix"
date: 2026-12-15
resumo: Dois FortiGates em ISPs MikroTik simulados no EVE-NG, com BGP, SD-WAN e monitoramento por Zabbix e Grafana.
tags: [FortiGate, SD-WAN, BGP, EVE-NG, Zabbix]
---
Este lab reúne em um só ambiente os temas que mais uso e estudo: roteamento dinâmico, SD-WAN e monitoramento. O repositório com a documentação está em [matheusdores/lab-fortigate-sdwan-bgp-zabbix](https://github.com/matheusdores/lab-fortigate-sdwan-bgp-zabbix).

## Ambiente

- **Simulador:** EVE-NG, com a internet entrando por uma cloud do próprio EVE-NG.
- **Firewalls:** dois FortiGates na versão 7.2.4, com licença trial.
- **ISPs:** dois roteadores MikroTik com RouterOS 7.7, acessados apenas pelo console do EVE-NG.
- **Gerência:** Zabbix e Grafana em uma rede separada, mais um PC de teste.

## Desenho

Os FortiGates são **independentes**, sem HA. Cada um sai por um ISP MikroTik pela `port3`, a `port1` liga os dois firewalls entre si e a `port2` fica na rede de gerência. O BGP roda nos dois FortiGates, e eu mesmo configuro os MikroTiks.

O desenho original previa HA, mas a decisão final foi manter firewalls independentes.

## Monitoramento

O Zabbix acompanha o estado do BGP e do SD-WAN, e o Grafana mostra os dados em painéis. Ter a gerência em uma rede separada espelha o que se faz em ambientes reais.

## Próximos passos

- Integrar FortiManager e FortiAnalyzer ao lab.
- Publicar topologia, endereçamento e configurações no repositório, com as versões usadas.
