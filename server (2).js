const express=require("express");
const http=require("http");
const {Server}=require("socket.io");
const app=express(),server=http.createServer(app),io=new Server(server,{maxHttpBufferSize:3000000});
const PAGE=Buffer.from("PCFkb2N0eXBlIGh0bWw+PGh0bWwgbGFuZz0ia28iPjxoZWFkPjxtZXRhIGNoYXJzZXQ9InV0Zi04Ij48bWV0YSBuYW1lPSJ2aWV3cG9ydCIgY29udGVudD0id2lkdGg9ZGV2aWNlLXdpZHRoLGluaXRpYWwtc2NhbGU9MSI+Cjx0aXRsZT7thZTroIjtjIzsi5wg7Iqk7LyA7LmYPC90aXRsZT48c3R5bGU+Cip7Ym94LXNpemluZzpib3JkZXItYm94fWJvZHl7bWFyZ2luOjA7Zm9udC1mYW1pbHk6c3lzdGVtLXVpLCJOb3RvIFNhbnMgS1IiLHNhbnMtc2VyaWY7YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCNmNGYwZmYsI2VhZjhmZik7Y29sb3I6IzI4MjQzZH0KbWFpbnttYXgtd2lkdGg6OTAwcHg7bWFyZ2luOmF1dG87cGFkZGluZzoyMnB4IDEycHggNjBweH0uY2FyZHtiYWNrZ3JvdW5kOiNmZmZmZmZmMjtib3JkZXItcmFkaXVzOjIycHg7cGFkZGluZzoyMnB4O21hcmdpbjoxNHB4IDA7Ym94LXNoYWRvdzowIDE0cHggNDBweCAjNDkzYTk1MWN9LmhpZGV7ZGlzcGxheTpub25lIWltcG9ydGFudH0KaDF7Y29sb3I6IzVjNDhkMX1idXR0b24saW5wdXQsc2VsZWN0e2ZvbnQ6aW5oZXJpdDtwYWRkaW5nOjEycHggMTRweDttYXJnaW46NXB4O2JvcmRlci1yYWRpdXM6MTNweDtib3JkZXI6MnB4IHNvbGlkICNlNGUwZjJ9YnV0dG9ue2JvcmRlcjowO2JhY2tncm91bmQ6IzZjNWNlNztjb2xvcjp3aGl0ZTtmb250LXdlaWdodDo4NTA7Y3Vyc29yOnBvaW50ZXJ9YnV0dG9uOmRpc2FibGVke29wYWNpdHk6LjR9LmFsdHtiYWNrZ3JvdW5kOiNlZWVhZmY7Y29sb3I6IzU5NDZjOX0ud2lkZXt3aWR0aDoxMDAlO21hcmdpbi10b3A6MTRweH0KLnJvd3tkaXNwbGF5OmZsZXg7Z2FwOjlweDthbGlnbi1pdGVtczpjZW50ZXI7ZmxleC13cmFwOndyYXB9LmNvZGV7Zm9udC1zaXplOjMwcHg7Zm9udC13ZWlnaHQ6OTUwO2xldHRlci1zcGFjaW5nOjVweH0ucGlsbHtiYWNrZ3JvdW5kOiNlZWVhZmY7Y29sb3I6IzU5NDZjOTtwYWRkaW5nOjZweCAxMHB4O2JvcmRlci1yYWRpdXM6OTk5cHg7Zm9udC13ZWlnaHQ6ODUwfQoucGxheWVyc3tkaXNwbGF5OmdyaWQ7Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOnJlcGVhdChhdXRvLWZpdCxtaW5tYXgoMTUwcHgsMWZyKSk7Z2FwOjhweH0ucGxheWVye2JhY2tncm91bmQ6I2Y2ZjRmZjtwYWRkaW5nOjExcHg7Ym9yZGVyLXJhZGl1czoxMnB4fS50aW1lcnttYXJnaW4tbGVmdDphdXRvO2ZvbnQtc2l6ZTozMHB4O2ZvbnQtd2VpZ2h0Ojk1MDtjb2xvcjojZGYzMTVkfS5jZW50ZXJ7dGV4dC1hbGlnbjpjZW50ZXJ9Lm11dGVke2NvbG9yOiM3NjcyODV9Ci5wcm9tcHR7YmFja2dyb3VuZDojZWVlYWZmO3BhZGRpbmc6MTVweDtib3JkZXItcmFkaXVzOjE0cHg7dGV4dC1hbGlnbjpjZW50ZXI7Zm9udC1zaXplOjIxcHg7Zm9udC13ZWlnaHQ6OTAwO21hcmdpbi1ib3R0b206MTRweH1jYW52YXN7ZGlzcGxheTpibG9jazt3aWR0aDoxMDAlO2hlaWdodDphdXRvO2JhY2tncm91bmQ6d2hpdGU7Ym9yZGVyOjJweCBzb2xpZCAjZGRkOGVkO2JvcmRlci1yYWRpdXM6MTVweDt0b3VjaC1hY3Rpb246bm9uZX0KLnJlY2VpdmVke2Rpc3BsYXk6YmxvY2s7d2lkdGg6MTAwJTttYXgtd2lkdGg6NjgwcHg7bWFyZ2luOjAgYXV0byAxNXB4O2JhY2tncm91bmQ6d2hpdGU7Ym9yZGVyOjJweCBzb2xpZCAjZGRkOGVkO2JvcmRlci1yYWRpdXM6MTVweH0ucmVzdWx0e2JvcmRlci1sZWZ0OjZweCBzb2xpZCAjOGI1Y2Y2fS5yZXN1bHQgaW1ne2Rpc3BsYXk6YmxvY2s7bWF4LXdpZHRoOjEwMCU7bWF4LWhlaWdodDo0ODBweDttYXJnaW46YXV0b30ucmVzdWx0VGV4dHtmb250LXNpemU6MjRweDtmb250LXdlaWdodDo5MDA7dGV4dC1hbGlnbjpjZW50ZXI7YmFja2dyb3VuZDojZjdmNWZmO3BhZGRpbmc6MThweDtib3JkZXItcmFkaXVzOjEzcHh9Ci5jaGF0TWVzc2FnZXN7aGVpZ2h0OjIyMHB4O292ZXJmbG93LXk6YXV0bztiYWNrZ3JvdW5kOiNmN2Y1ZmY7Ym9yZGVyOjJweCBzb2xpZCAjZTRlMGYyO2JvcmRlci1yYWRpdXM6MTRweDtwYWRkaW5nOjEwcHh9Ci5jaGF0TWVzc2FnZXtwYWRkaW5nOjdweCA5cHg7bWFyZ2luOjVweCAwO2JhY2tncm91bmQ6d2hpdGU7Ym9yZGVyLXJhZGl1czoxMHB4O292ZXJmbG93LXdyYXA6YW55d2hlcmV9LmNoYXRNZXNzYWdlIGJ7Y29sb3I6IzU5NDZjOTttYXJnaW4tcmlnaHQ6N3B4fQouY2hhdElucHV0Um93e2Rpc3BsYXk6Z3JpZDtncmlkLXRlbXBsYXRlLWNvbHVtbnM6MWZyIGF1dG87Z2FwOjdweDttYXJnaW4tdG9wOjhweH0uY2hhdElucHV0Um93IGlucHV0e21hcmdpbjowfS5jaGF0SW5wdXRSb3cgYnV0dG9ue21hcmdpbjowfQoudG9vbC1hY3RpdmV7b3V0bGluZTozcHggc29saWQgI2E4OWNmMDtiYWNrZ3JvdW5kOiNkZGQ2ZmYhaW1wb3J0YW50O2NvbG9yOiMzZjMxOWQhaW1wb3J0YW50fS5zZXR0aW5nTGFiZWx7ZGlzcGxheTppbmxpbmUtZ3JpZDtnYXA6M3B4O21hcmdpbjo1cHg7Y29sb3I6IzViNTc2Yjtmb250LXNpemU6MTNweDtmb250LXdlaWdodDo4MDB9LnNldHRpbmdMYWJlbCBzZWxlY3R7bWFyZ2luOjB9Ci50b2FzdHtwb3NpdGlvbjpmaXhlZDtsZWZ0OjUwJTtib3R0b206MThweDt0cmFuc2Zvcm06dHJhbnNsYXRlKC01MCUsMjBweCk7b3BhY2l0eTowO2JhY2tncm91bmQ6IzI4MjQzZDtjb2xvcjp3aGl0ZTtwYWRkaW5nOjExcHggMTdweDtib3JkZXItcmFkaXVzOjEycHg7dHJhbnNpdGlvbjouMnM7ei1pbmRleDoyMH0udG9hc3Quc2hvd3tvcGFjaXR5OjE7dHJhbnNmb3JtOnRyYW5zbGF0ZSgtNTAlLDApfQpAbWVkaWEobWF4LXdpZHRoOjYwMHB4KXsuY2hhdE1lc3NhZ2Vze2hlaWdodDoxNzBweH0uY2hhdElucHV0Um93e2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnJ9LmNoYXRJbnB1dFJvdyBidXR0b257d2lkdGg6MTAwJX19Cjwvc3R5bGU+PC9oZWFkPjxib2R5PjxtYWluPgo8aDE+4pyP77iPIO2FlOugiO2MjOyLnCDsiqTsvIDsuZg8L2gxPgo8c2VjdGlvbiBpZD0iaG9tZSIgY2xhc3M9ImNhcmQiPjxoMj7qsozsnoQg7LC46rCAPC9oMj48aW5wdXQgaWQ9Im5hbWUiIG1heGxlbmd0aD0iMTIiIHBsYWNlaG9sZGVyPSLri4nrhKTsnoQiPjxkaXY+PGJ1dHRvbiBpZD0iY3JlYXRlIj7sg4gg67CpIOunjOuTpOq4sDwvYnV0dG9uPjwvZGl2Pjxocj4KPGlucHV0IGlkPSJqb2luQ29kZSIgbWF4bGVuZ3RoPSI2IiBwbGFjZWhvbGRlcj0iNuyekOumrCDrsKkg7L2U65OcIj48YnV0dG9uIGlkPSJqb2luIj7rsKkg7J6F7J6lPC9idXR0b24+PHAgY2xhc3M9Im11dGVkIj40fjEy66qF7J20IOyYqOudvOyduOycvOuhnCDtlajqu5gg7ZSM66CI7J207ZWgIOyImCDsnojsirXri4jri6QuPC9wPjwvc2VjdGlvbj4KPHNlY3Rpb24gaWQ9ImxvYmJ5IiBjbGFzcz0iaGlkZSI+PGRpdiBjbGFzcz0iY2FyZCByb3ciPjxkaXY+67CpIOy9lOuTnDxkaXYgaWQ9InJvb21Db2RlIiBjbGFzcz0iY29kZSI+LS0tLS0tPC9kaXY+PC9kaXY+PGJ1dHRvbiBpZD0iY29weSIgY2xhc3M9ImFsdCI+7L2U65OcIOuzteyCrDwvYnV0dG9uPjwvZGl2Pgo8ZGl2IGNsYXNzPSJjYXJkIj48ZGl2IGNsYXNzPSJyb3ciPjxoMj7ssLjqsIDsnpA8L2gyPjxzcGFuIGlkPSJjb3VudCIgY2xhc3M9InBpbGwiPjAvMTI8L3NwYW4+PC9kaXY+PGRpdiBpZD0icGxheWVycyIgY2xhc3M9InBsYXllcnMiPjwvZGl2PjwvZGl2Pgo8ZGl2IGNsYXNzPSJjYXJkIj48aDI+6rKM7J6EIOyEpOyglTwvaDI+PGRpdiBpZD0iaG9zdENvbnRyb2xzIj4KPGRpdiBjbGFzcz0ic2V0dGluZ0xhYmVsIj7soJzsi5zslrQg64Kc7J2064+EPHNwYW4gY2xhc3M9InBpbGwiPuyJrOybgMK367O07Ya1wrfslrTroKTsm4Ag656c642kPC9zcGFuPjwvZGl2Pgo8bGFiZWwgY2xhc3M9InNldHRpbmdMYWJlbCI+7KCc7ZWcIOyLnOqwhDxzZWxlY3QgaWQ9InNlY29uZHMiPjxvcHRpb24gdmFsdWU9IjIwIj4yMOy0iDwvb3B0aW9uPjxvcHRpb24gdmFsdWU9IjMwIiBzZWxlY3RlZD4zMOy0iDwvb3B0aW9uPjxvcHRpb24gdmFsdWU9IjQwIj40MOy0iDwvb3B0aW9uPjxvcHRpb24gdmFsdWU9IjUwIj41MOy0iDwvb3B0aW9uPjxvcHRpb24gdmFsdWU9IjYwIj4x67aEPC9vcHRpb24+PC9zZWxlY3Q+PC9sYWJlbD4KPGxhYmVsIGNsYXNzPSJzZXR0aW5nTGFiZWwiPu2ZgOyImCDsnbjsm5Ag7KeE7ZaJIOuwqeyLnTxzZWxlY3QgaWQ9Im9kZE1vZGUiPjxvcHRpb24gdmFsdWU9ImRpcmVjdCI+7LKrIOyjvOyekOqwgCDsoJzsi5zslrQg7KeB7KCRIOyeheugpTwvb3B0aW9uPjxvcHRpb24gdmFsdWU9ImJyaWRnZSI+6re466a8IOydtOyWtCDqt7jrpqzquLA8L29wdGlvbj48L3NlbGVjdD48L2xhYmVsPgo8YnV0dG9uIGlkPSJzdGFydCI+6rKM7J6EIOyLnOyekTwvYnV0dG9uPjwvZGl2PjxwIGlkPSJndWVzdFNldHRpbmdzIj48L3A+PHAgY2xhc3M9Im11dGVkIj7soJzsi5zslrQgMjQw6rCc7JeQ7IScIOuCnOydtOuPhOulvCDrrLTsnpHsnITroZwg672R7Iq164uI64ukLiDtmYDsiJgg7J247JuQIOuwqeyLneydgCDssLjqsIDsnpDqsIAgNcK3N8K3OcK3MTHrqoXsnbwg65WM66eMIOyggeyaqeuQqeuLiOuLpC4g6rKM7J6E66eI64ukIOyghOyytCDsiJzshJzripQg66y07J6R7JyE66GcIOyEnuyeheuLiOuLpC48L3A+PC9kaXY+PC9zZWN0aW9uPgo8c2VjdGlvbiBpZD0iZ2FtZSIgY2xhc3M9ImhpZGUiPjxkaXYgY2xhc3M9ImNhcmQgcm93Ij48YiBpZD0icHJvZ3Jlc3MiPuykgOu5hCDspJE8L2I+PHNwYW4gaWQ9InRpbWVyIiBjbGFzcz0idGltZXIiPjA8L3NwYW4+PC9kaXY+CjxkaXYgaWQ9IndhaXRpbmciIGNsYXNzPSJjYXJkIGNlbnRlciI+PGgyPuuLpOuluCDssLjqsIDsnpDsnZgg7LCo66GA7J6F64uI64ukPC9oMj48cCBpZD0id2FpdGluZ05hbWUiPjwvcD48L2Rpdj4KPGRpdiBpZD0idHVybiIgY2xhc3M9ImNhcmQgaGlkZSI+PGRpdiBpZD0icHJvbXB0IiBjbGFzcz0icHJvbXB0Ij48L2Rpdj4KPGRpdiBpZD0id29yZEJveCIgY2xhc3M9ImhpZGUgY2VudGVyIj48aW5wdXQgaWQ9ImN1c3RvbVdvcmQiIG1heGxlbmd0aD0iMzAiIHBsYWNlaG9sZGVyPSLri6Trpbgg7LC46rCA7J6Q65Ok7J20IOunnu2ekCDsoJzsi5zslrTrpbwg7J6F66ClIj48YnV0dG9uIGlkPSJzdWJtaXRXb3JkIj7soJzsi5zslrQg7KCc7LacPC9idXR0b24+PHAgY2xhc3M9Im11dGVkIj7soJzsi5zslrTripQg65GQIOuyiOynuCDso7zsnpDsl5Dqsozrp4wg6rO16rCc65Cp64uI64ukLjwvcD48L2Rpdj4KPGRpdiBpZD0iZHJhd0JveCIgY2xhc3M9ImhpZGUiPjxjYW52YXMgaWQ9ImNhbnZhcyIgd2lkdGg9IjkwMCIgaGVpZ2h0PSI2MDAiPjwvY2FudmFzPgo8ZGl2IGNsYXNzPSJyb3ciPjxidXR0b24gaWQ9InBlbk1vZGUiIGNsYXNzPSJhbHQgdG9vbC1hY3RpdmUiPuKcj++4jyDtjpw8L2J1dHRvbj48YnV0dG9uIGlkPSJlcmFzZXJNb2RlIiBjbGFzcz0iYWx0Ij7wn6e9IOyngOyasOqwnDwvYnV0dG9uPjxpbnB1dCBpZD0iY29sb3IiIHR5cGU9ImNvbG9yIiB2YWx1ZT0iIzI1MjIzOCI+PHNlbGVjdCBpZD0iYnJ1c2giPjxvcHRpb24gdmFsdWU9IjQiPuyWh+qyjDwvb3B0aW9uPjxvcHRpb24gdmFsdWU9IjkiIHNlbGVjdGVkPuuztO2GtTwvb3B0aW9uPjxvcHRpb24gdmFsdWU9IjE4Ij7qtbXqsow8L29wdGlvbj48L3NlbGVjdD48YnV0dG9uIGlkPSJjbGVhciIgY2xhc3M9ImFsdCI+8J+Xke+4jyDsoITssrQg7KeA7Jqw6riwPC9idXR0b24+PC9kaXY+PGJ1dHRvbiBpZD0ic3VibWl0RHJhdyIgY2xhc3M9IndpZGUiPuq3uOumvCDsoJzstpw8L2J1dHRvbj48L2Rpdj4KPGRpdiBpZD0iZ3Vlc3NCb3giIGNsYXNzPSJoaWRlIGNlbnRlciI+PGltZyBpZD0icmVjZWl2ZWQiIGNsYXNzPSJyZWNlaXZlZCI+PGlucHV0IGlkPSJndWVzcyIgbWF4bGVuZ3RoPSI2MCIgcGxhY2Vob2xkZXI9Iuq3uOumvOydtCDrrLTsl4fsnbjsp4Ag7J6F66ClIj48YnV0dG9uIGlkPSJzdWJtaXRHdWVzcyI+7LaU7LihIOygnOy2nDwvYnV0dG9uPjwvZGl2PjwvZGl2Pjwvc2VjdGlvbj4KPHNlY3Rpb24gaWQ9InJlc3VsdCIgY2xhc3M9ImhpZGUiPjxkaXYgY2xhc3M9ImNhcmQgY2VudGVyIj48cD7sspjsnYwg7KCc7Iuc7Ja0PC9wPjxkaXYgaWQ9Im9yaWdpbmFsV29yZCIgY2xhc3M9ImNvZGUiPjwvZGl2PjwvZGl2PjxkaXYgaWQ9InJlc3VsdExpc3QiPjwvZGl2Pgo8ZGl2IGNsYXNzPSJjYXJkIGNlbnRlciI+PGJ1dHRvbiBpZD0iYWdhaW4iPuuMgOq4sOyLpOuhnCDrj4zslYTqsIDquLA8L2J1dHRvbj48cCBpZD0iYWdhaW5XYWl0Ij7rsKnsnqXsnbQg64uk7J2MIOqyjOyehOydhCDspIDruYTtlZjqs6Ag7J6I7Iq164uI64ukLjwvcD48L2Rpdj48L3NlY3Rpb24+CjxzZWN0aW9uIGlkPSJjaGF0Q2FyZCIgY2xhc3M9ImNhcmQgaGlkZSI+PGRpdiBjbGFzcz0icm93Ij48aDIgc3R5bGU9Im1hcmdpbjowIj7wn5KsIOyxhO2MhTwvaDI+PHNwYW4gY2xhc3M9Im11dGVkIj7snpDsnKDroa3qsowg64yA7ZmU7ZWY7IS47JqUPC9zcGFuPjwvZGl2PjxkaXYgaWQ9ImNoYXRNZXNzYWdlcyIgY2xhc3M9ImNoYXRNZXNzYWdlcyI+PC9kaXY+PGRpdiBjbGFzcz0iY2hhdElucHV0Um93Ij48aW5wdXQgaWQ9ImNoYXRJbnB1dCIgbWF4bGVuZ3RoPSIyMDAiIHBsYWNlaG9sZGVyPSLrqZTsi5zsp4Drpbwg7J6F66Cl7ZWY7IS47JqUIj48YnV0dG9uIGlkPSJjaGF0U2VuZCI+7KCE7IahPC9idXR0b24+PC9kaXY+PC9zZWN0aW9uPgo8L21haW4+PGRpdiBpZD0idG9hc3QiIGNsYXNzPSJ0b2FzdCI+PC9kaXY+PHNjcmlwdCBzcmM9Ii9zb2NrZXQuaW8vc29ja2V0LmlvLmpzIj48L3NjcmlwdD48c2NyaXB0Pgpjb25zdCBzPWlvKCksJD14PT5kb2N1bWVudC5nZXRFbGVtZW50QnlJZCh4KTtsZXQgbWU9IiIscm9vbT1udWxsLGFjdGl2ZT1udWxsLHRpY2s9bnVsbCxkcmF3aW5nPWZhbHNlLGxhc3Q9bnVsbCxlcmFzaW5nPWZhbHNlOwpmdW5jdGlvbiBzaG93KGlkKXtbImhvbWUiLCJsb2JieSIsImdhbWUiLCJyZXN1bHQiXS5mb3JFYWNoKHg9PiQoeCkuY2xhc3NMaXN0LnRvZ2dsZSgiaGlkZSIseCE9PWlkKSk7JCgiY2hhdENhcmQiKS5jbGFzc0xpc3QudG9nZ2xlKCJoaWRlIixpZD09PSJob21lInx8IXJvb20pfQpmdW5jdGlvbiB0b2FzdCh0KXskKCJ0b2FzdCIpLnRleHRDb250ZW50PXQ7JCgidG9hc3QiKS5jbGFzc0xpc3QuYWRkKCJzaG93Iik7Y2xlYXJUaW1lb3V0KCQoInRvYXN0IikudCk7JCgidG9hc3QiKS50PXNldFRpbWVvdXQoKCk9PiQoInRvYXN0IikuY2xhc3NMaXN0LnJlbW92ZSgic2hvdyIpLDI0MDApfQpmdW5jdGlvbiBlc2MoeCl7cmV0dXJuIFN0cmluZyh4Pz8iIikucmVwbGFjZSgvWyY8PiInXS9nLGM9Pih7IiYiOiImYW1wOyIsIjwiOiImbHQ7IiwiPiI6IiZndDsiLCciJzoiJnF1b3Q7IiwiJyI6IiYjMzk7In1bY10pKX0KJCgibmFtZSIpLnZhbHVlPWxvY2FsU3RvcmFnZS50ZWxlTmFtZXx8IiI7JCgiam9pbkNvZGUiKS5vbmlucHV0PWU9PmUudGFyZ2V0LnZhbHVlPWUudGFyZ2V0LnZhbHVlLnRvVXBwZXJDYXNlKCkucmVwbGFjZSgvW15BLVowLTldL2csIiIpLnNsaWNlKDAsNik7CmZ1bmN0aW9uIGVudGVyKHR5cGUpe2NvbnN0IG5hbWU9JCgibmFtZSIpLnZhbHVlLnRyaW0oKTtsb2NhbFN0b3JhZ2UudGVsZU5hbWU9bmFtZTtzLmVtaXQodHlwZSx7bmFtZSxjb2RlOiQoImpvaW5Db2RlIikudmFsdWV9LHI9PntpZighci5vaylyZXR1cm4gdG9hc3Qoci5tc2cpO21lPXIubWU7cm9vbT1yLnJvb207c2hvdygibG9iYnkiKTtyZW5kZXIoKX0pfQokKCJjcmVhdGUiKS5vbmNsaWNrPSgpPT5lbnRlcigiY3JlYXRlIik7JCgiam9pbiIpLm9uY2xpY2s9KCk9PmVudGVyKCJqb2luIik7JCgiY29weSIpLm9uY2xpY2s9YXN5bmMoKT0+e3RyeXthd2FpdCBuYXZpZ2F0b3IuY2xpcGJvYXJkLndyaXRlVGV4dChyb29tLmNvZGUpO3RvYXN0KCLsvZTrk5zrpbwg67O17IKs7ZaI7Iq164uI64ukLiIpfWNhdGNoe3RvYXN0KHJvb20uY29kZSl9fTsKZnVuY3Rpb24gcmVuZGVyKCl7aWYoIXJvb20pcmV0dXJuOyQoInJvb21Db2RlIikudGV4dENvbnRlbnQ9cm9vbS5jb2RlOyQoImNvdW50IikudGV4dENvbnRlbnQ9cm9vbS5wbGF5ZXJzLmxlbmd0aCsiLzEyIjskKCJwbGF5ZXJzIikuaW5uZXJIVE1MPXJvb20ucGxheWVycy5tYXAocD0+JzxkaXYgY2xhc3M9InBsYXllciI+Jytlc2MocC5uYW1lKSsocC5pZD09PXJvb20uaG9zdElkPyIg8J+RkSI6IiIpKyhwLmlkPT09bWU/IiAo64KYKSI6IiIpKyI8L2Rpdj4iKS5qb2luKCIiKTsKY29uc3QgaG9zdD1yb29tLmhvc3RJZD09PW1lOyQoImhvc3RDb250cm9scyIpLmNsYXNzTGlzdC50b2dnbGUoImhpZGUiLCFob3N0KTskKCJndWVzdFNldHRpbmdzIikuY2xhc3NMaXN0LnRvZ2dsZSgiaGlkZSIsaG9zdCk7JCgiZ3Vlc3RTZXR0aW5ncyIpLnRleHRDb250ZW50PSLsoJzsi5zslrQ6IOyghOyytCDrgpzsnbTrj4Qg656c642kIMK3ICIrcm9vbS5zZXR0aW5ncy5zZWNvbmRzKyLstIggwrcg7ZmA7IiYIOyduOybkDogIisocm9vbS5zZXR0aW5ncy5vZGRNb2RlPT09ImRpcmVjdCI/IuyyqyDso7zsnpAg7KCc7Iuc7Ja0IOyeheugpSI6Iuq3uOumvCDsnbTslrQg6re466as6riwIik7JCgic2Vjb25kcyIpLnZhbHVlPXJvb20uc2V0dGluZ3Muc2Vjb25kczskKCJvZGRNb2RlIikudmFsdWU9cm9vbS5zZXR0aW5ncy5vZGRNb2RlfHwiZGlyZWN0IjskKCJzdGFydCIpLmRpc2FibGVkPXJvb20ucGxheWVycy5sZW5ndGg8NDtyZW5kZXJDaGF0KHJvb20uY2hhdHx8W10pfQpzLm9uKCJyb29tIixyPT57cm9vbT1yO2lmKHIuc3RhdHVzPT09ImxvYmJ5Iil7c2hvdygibG9iYnkiKTtyZW5kZXIoKX1lbHNlIGlmKHIuc3RhdHVzPT09InBsYXlpbmciKXNob3coImdhbWUiKX0pOwpmdW5jdGlvbiBzZXR0aW5ncyhjYj0oKT0+e30pe3MuZW1pdCgic2V0dGluZ3MiLHtzZWNvbmRzOiskKCJzZWNvbmRzIikudmFsdWUsb2RkTW9kZTokKCJvZGRNb2RlIikudmFsdWV9LGNiKX0KJCgic2Vjb25kcyIpLm9uY2hhbmdlPSgpPT5zZXR0aW5ncygpOyQoIm9kZE1vZGUiKS5vbmNoYW5nZT0oKT0+c2V0dGluZ3MoKTskKCJzdGFydCIpLm9uY2xpY2s9KCk9PnNldHRpbmdzKCgpPT5zLmVtaXQoInN0YXJ0Iix7fSxyPT57aWYoIXIub2spdG9hc3Qoci5tc2cpfSkpOwpzLm9uKCJwcm9ncmVzcyIsZD0+e3Nob3coImdhbWUiKTskKCJwcm9ncmVzcyIpLnRleHRDb250ZW50PWQudHVybisiIC8gIitkLnRvdGFsKyIgwrcgIitkLm5hbWUrIuuLmOydmCDssKjroYAiOyQoIndhaXRpbmdOYW1lIikudGV4dENvbnRlbnQ9ZC5uYW1lKyLri5jsnbQg7KeE7ZaJIOykkeyeheuLiOuLpC4iO3RpbWVyKGQuZW5kcyk7aWYoIWFjdGl2ZSl7JCgid2FpdGluZyIpLmNsYXNzTGlzdC5yZW1vdmUoImhpZGUiKTskKCJ0dXJuIikuY2xhc3NMaXN0LmFkZCgiaGlkZSIpfX0pOwpzLm9uKCJ0dXJuIixkPT57YWN0aXZlPWQ7JCgid2FpdGluZyIpLmNsYXNzTGlzdC5hZGQoImhpZGUiKTskKCJ0dXJuIikuY2xhc3NMaXN0LnJlbW92ZSgiaGlkZSIpOyQoIndvcmRCb3giKS5jbGFzc0xpc3QudG9nZ2xlKCJoaWRlIixkLmFjdGlvbiE9PSJzZXR3b3JkIik7JCgiZHJhd0JveCIpLmNsYXNzTGlzdC50b2dnbGUoImhpZGUiLGQuYWN0aW9uIT09ImRyYXciKTskKCJndWVzc0JveCIpLmNsYXNzTGlzdC50b2dnbGUoImhpZGUiLGQuYWN0aW9uIT09Imd1ZXNzIik7dGltZXIoZC5lbmRzKTsKaWYoZC5hY3Rpb249PT0ic2V0d29yZCIpeyQoInByb21wdCIpLnRleHRDb250ZW50PSLri6Trpbgg7LC46rCA7J6Q65Ok7J20IOunnu2ekCDsoJzsi5zslrTrpbwg7KeB7KCRIOyeheugpe2VmOyEuOyalCI7JCgiY3VzdG9tV29yZCIpLnZhbHVlPSIiO3NldFRpbWVvdXQoKCk9PiQoImN1c3RvbVdvcmQiKS5mb2N1cygpLDUwKX0KZWxzZSBpZihkLmFjdGlvbj09PSJkcmF3Iil7YmxhbmsoKTtzZXRUb29sKGZhbHNlKTtpZihkLmlucHV0LnR5cGU9PT0id29yZCIpJCgicHJvbXB0IikudGV4dENvbnRlbnQ9IuygnOyLnOyWtDogIitkLmlucHV0LnZhbHVlO2Vsc2V7JCgicHJvbXB0IikudGV4dENvbnRlbnQ9ZC5icmlkZ2U/IuydtOyghCDqt7jrprzsnYQg67O06rOgIOu5hOyKt+2VmOqyjCDsnbTslrQg6re466CkIOyjvOyEuOyalCI6Iuy2lOy4oTogIitkLmlucHV0LnZhbHVlO2lmKGQuYnJpZGdlKWdob3N0KGQuaW5wdXQudmFsdWUpfX0KZWxzZXskKCJwcm9tcHQiKS50ZXh0Q29udGVudD1kLmZpbmFsPyLrp4jsp4Drp4kg7KCV64u17J2EIOunnu2YgCDso7zshLjsmpQhIjoi6re466a87J2EIOuztOqzoCDstpTsuKHtlZjshLjsmpQiOyQoInJlY2VpdmVkIikuc3JjPWQuaW5wdXQudmFsdWV8fGJsYW5rSW1hZ2UoKTskKCJndWVzcyIpLnZhbHVlPSIiO3NldFRpbWVvdXQoKCk9PiQoImd1ZXNzIikuZm9jdXMoKSw1MCl9fSk7CmZ1bmN0aW9uIHRpbWVyKGVuZCl7Y2xlYXJJbnRlcnZhbCh0aWNrKTtjb25zdCBmPSgpPT57Y29uc3Qgbj1NYXRoLm1heCgwLE1hdGguY2VpbCgoZW5kLURhdGUubm93KCkpLzEwMDApKTskKCJ0aW1lciIpLnRleHRDb250ZW50PW47aWYoIW4pe2NsZWFySW50ZXJ2YWwodGljayk7aWYoYWN0aXZlKXN1Ym1pdCh0cnVlKX19O2YoKTt0aWNrPXNldEludGVydmFsKGYsMjUwKX0KZnVuY3Rpb24gc3VibWl0KGF1dG8pe2lmKCFhY3RpdmUpcmV0dXJuO2xldCB2YWx1ZTtpZihhY3RpdmUuYWN0aW9uPT09InNldHdvcmQiKXt2YWx1ZT17dHlwZToid29yZCIsdmFsdWU6JCgiY3VzdG9tV29yZCIpLnZhbHVlLnRyaW0oKX07aWYoIXZhbHVlLnZhbHVlJiYhYXV0bylyZXR1cm4gdG9hc3QoIuygnOyLnOyWtOulvCDsnoXroKXtlZjshLjsmpQuIil9CmVsc2UgaWYoYWN0aXZlLmFjdGlvbj09PSJkcmF3Iil2YWx1ZT17dHlwZToiZHJhd2luZyIsdmFsdWU6Y2FudmFzLnRvRGF0YVVSTCgiaW1hZ2UvanBlZyIsLjcyKX07CmVsc2V7dmFsdWU9e3R5cGU6InRleHQiLHZhbHVlOiQoImd1ZXNzIikudmFsdWUudHJpbSgpfHwoYXV0bz8iKOyLnOqwhCDstIjqs7wpIjoiIil9O2lmKCF2YWx1ZS52YWx1ZSlyZXR1cm4gdG9hc3QoIuuLteydhCDsnoXroKXtlZjshLjsmpQuIil9CmFjdGl2ZT1udWxsO3MuZW1pdCgic3VibWl0Iix2YWx1ZSk7JCgidHVybiIpLmNsYXNzTGlzdC5hZGQoImhpZGUiKTskKCJ3YWl0aW5nIikuY2xhc3NMaXN0LnJlbW92ZSgiaGlkZSIpfQokKCJzdWJtaXRXb3JkIikub25jbGljaz0oKT0+c3VibWl0KGZhbHNlKTskKCJzdWJtaXREcmF3Iikub25jbGljaz0oKT0+c3VibWl0KGZhbHNlKTskKCJzdWJtaXRHdWVzcyIpLm9uY2xpY2s9KCk9PnN1Ym1pdChmYWxzZSk7JCgiY3VzdG9tV29yZCIpLm9ua2V5ZG93bj1lPT57aWYoZS5rZXk9PT0iRW50ZXIiKXN1Ym1pdChmYWxzZSl9OyQoImd1ZXNzIikub25rZXlkb3duPWU9PntpZihlLmtleT09PSJFbnRlciIpc3VibWl0KGZhbHNlKX07CnMub24oInJlc3VsdCIsZD0+e2FjdGl2ZT1udWxsO2NsZWFySW50ZXJ2YWwodGljayk7c2hvdygicmVzdWx0Iik7JCgib3JpZ2luYWxXb3JkIikudGV4dENvbnRlbnQ9ZC53b3JkOyQoInJlc3VsdExpc3QiKS5pbm5lckhUTUw9ZC5jaGFpbi5tYXAoKHgsaSk9Pic8ZGl2IGNsYXNzPSJjYXJkIHJlc3VsdCI+PGI+JysoaSsxKSsiLiAiK2VzYyh4Lm5hbWUpKyLri5jsnZggIisoeC50eXBlPT09ImRyYXdpbmciPyLqt7jrprwiOngudHlwZT09PSJwcm9tcHQiPyLsoJzsi5zslrQg7J6F66ClIjoi7LaU7LihIikrJzwvYj4nKyh4LnR5cGU9PT0iZHJhd2luZyI/KHgudmFsdWU/JzxpbWcgc3JjPSInK3gudmFsdWUrJyI+JzonPGRpdiBjbGFzcz0icmVzdWx0VGV4dCI+KOq3uOumvCDsl4bsnYwpPC9kaXY+Jyk6JzxkaXYgY2xhc3M9InJlc3VsdFRleHQiPicrZXNjKHgudmFsdWUpKyc8L2Rpdj4nKSsiPC9kaXY+Iikuam9pbigiIik7Y29uc3QgaG9zdD1yb29tLmhvc3RJZD09PW1lOyQoImFnYWluIikuY2xhc3NMaXN0LnRvZ2dsZSgiaGlkZSIsIWhvc3QpOyQoImFnYWluV2FpdCIpLmNsYXNzTGlzdC50b2dnbGUoImhpZGUiLGhvc3QpfSk7CiQoImFnYWluIikub25jbGljaz0oKT0+cy5lbWl0KCJsb2JieSIpOwpjb25zdCBjYW52YXM9JCgiY2FudmFzIiksY3R4PWNhbnZhcy5nZXRDb250ZXh0KCIyZCIpO2Z1bmN0aW9uIGJsYW5rKCl7Y3R4Lmdsb2JhbEFscGhhPTE7Y3R4LmZpbGxTdHlsZT0id2hpdGUiO2N0eC5maWxsUmVjdCgwLDAsOTAwLDYwMCl9ZnVuY3Rpb24gcG9pbnQoZSl7Y29uc3Qgcj1jYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7cmV0dXJue3g6KGUuY2xpZW50WC1yLmxlZnQpKjkwMC9yLndpZHRoLHk6KGUuY2xpZW50WS1yLnRvcCkqNjAwL3IuaGVpZ2h0fX0KZnVuY3Rpb24gc2V0VG9vbCh1c2VFcmFzZXIpe2VyYXNpbmc9dXNlRXJhc2VyOyQoInBlbk1vZGUiKS5jbGFzc0xpc3QudG9nZ2xlKCJ0b29sLWFjdGl2ZSIsIWVyYXNpbmcpOyQoImVyYXNlck1vZGUiKS5jbGFzc0xpc3QudG9nZ2xlKCJ0b29sLWFjdGl2ZSIsZXJhc2luZyk7Y2FudmFzLnN0eWxlLmN1cnNvcj1lcmFzaW5nPyJjZWxsIjoiY3Jvc3NoYWlyIn0KY2FudmFzLm9ucG9pbnRlcmRvd249ZT0+e2RyYXdpbmc9dHJ1ZTtsYXN0PXBvaW50KGUpO2NhbnZhcy5zZXRQb2ludGVyQ2FwdHVyZShlLnBvaW50ZXJJZCl9O2NhbnZhcy5vbnBvaW50ZXJtb3ZlPWU9PntpZighZHJhd2luZylyZXR1cm47Y29uc3QgcD1wb2ludChlKTtjdHguYmVnaW5QYXRoKCk7Y3R4Lm1vdmVUbyhsYXN0LngsbGFzdC55KTtjdHgubGluZVRvKHAueCxwLnkpO2N0eC5zdHJva2VTdHlsZT1lcmFzaW5nPyIjZmZmZmZmIjokKCJjb2xvciIpLnZhbHVlO2N0eC5saW5lV2lkdGg9KyQoImJydXNoIikudmFsdWU7Y3R4LmxpbmVDYXA9InJvdW5kIjtjdHgubGluZUpvaW49InJvdW5kIjtjdHguc3Ryb2tlKCk7bGFzdD1wfTtjYW52YXMub25wb2ludGVydXA9KCk9PmRyYXdpbmc9ZmFsc2U7CiQoInBlbk1vZGUiKS5vbmNsaWNrPSgpPT5zZXRUb29sKGZhbHNlKTskKCJlcmFzZXJNb2RlIikub25jbGljaz0oKT0+c2V0VG9vbCh0cnVlKTskKCJjbGVhciIpLm9uY2xpY2s9KCk9PntpZihjb25maXJtKCLqt7jrprzsnYQg7KCE67aAIOyngOyauOq5jOyalD8iKSlibGFuaygpfTsKZnVuY3Rpb24gZ2hvc3Qoc3JjKXtpZighc3JjKXJldHVybjtjb25zdCBpbT1uZXcgSW1hZ2UoKTtpbS5vbmxvYWQ9KCk9PntjdHguZ2xvYmFsQWxwaGE9LjI7Y3R4LmRyYXdJbWFnZShpbSwwLDAsOTAwLDYwMCk7Y3R4Lmdsb2JhbEFscGhhPTF9O2ltLnNyYz1zcmN9ZnVuY3Rpb24gYmxhbmtJbWFnZSgpe2NvbnN0IGM9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgiY2FudmFzIik7Yy53aWR0aD05MDA7Yy5oZWlnaHQ9NjAwO2NvbnN0IHg9Yy5nZXRDb250ZXh0KCIyZCIpO3guZmlsbFN0eWxlPSJ3aGl0ZSI7eC5maWxsUmVjdCgwLDAsOTAwLDYwMCk7cmV0dXJuIGMudG9EYXRhVVJMKCl9YmxhbmsoKTtzZXRUb29sKGZhbHNlKTsKZnVuY3Rpb24gcmVuZGVyQ2hhdChsaXN0KXskKCJjaGF0TWVzc2FnZXMiKS5pbm5lckhUTUw9bGlzdC5tYXAobT0+JzxkaXYgY2xhc3M9ImNoYXRNZXNzYWdlIj48Yj4nK2VzYyhtLm5hbWUpKyc8L2I+Jytlc2MobS50ZXh0KSsnPC9kaXY+Jykuam9pbigiIik7JCgiY2hhdE1lc3NhZ2VzIikuc2Nyb2xsVG9wPSQoImNoYXRNZXNzYWdlcyIpLnNjcm9sbEhlaWdodH0KZnVuY3Rpb24gc2VuZENoYXQoKXtjb25zdCB0ZXh0PSQoImNoYXRJbnB1dCIpLnZhbHVlLnRyaW0oKTtpZighdGV4dClyZXR1cm47cy5lbWl0KCJjaGF0Iix7dGV4dH0pOyQoImNoYXRJbnB1dCIpLnZhbHVlPSIifQokKCJjaGF0U2VuZCIpLm9uY2xpY2s9c2VuZENoYXQ7JCgiY2hhdElucHV0Iikub25rZXlkb3duPWU9PntpZihlLmtleT09PSJFbnRlciIpc2VuZENoYXQoKX07cy5vbigiY2hhdCIsbT0+e2lmKCFyb29tKXJldHVybjtyb29tLmNoYXQ9cm9vbS5jaGF0fHxbXTtyb29tLmNoYXQucHVzaChtKTtpZihyb29tLmNoYXQubGVuZ3RoPjUwKXJvb20uY2hhdC5zaGlmdCgpO3JlbmRlckNoYXQocm9vbS5jaGF0KX0pOwpzLm9uKCJkaXNjb25uZWN0IiwoKT0+dG9hc3QoIuyEnOuyhCDsl7DqsrDsnbQg64GK6rK87Iq164uI64ukLiIpKTsKPC9zY3JpcHQ+PC9ib2R5PjwvaHRtbD4=","base64").toString("utf8");
app.get("/",(_,res)=>res.type("html").send(PAGE));
app.get("/health",(_,res)=>res.json({ok:true}));

const rooms=new Map(),CHARS="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const WORDS={
 easy:["사과","바나나","수박","딸기","포도","파인애플","복숭아","레몬","아이스크림","케이크","피자","햄버거","라면","김밥","붕어빵","팝콘","도넛","초밥","달걀프라이","솜사탕","고양이","강아지","토끼","햄스터","기린","코끼리","사자","호랑이","원숭이","펭귄","문어","상어","고래","돌고래","달팽이","거북이","공룡","병아리","부엉이","나비","자동차","버스","기차","비행기","자전거","오토바이","배","로켓","택시","트럭","우산","선글라스","왕관","모자","신발","양말","가방","시계","연필","지우개","침대","의자","냉장고","텔레비전","컴퓨터","휴대전화","카메라","기타","피아노","풍선","눈사람","해바라기","무지개","별똥별","구름","번개","화산","선물상자","축구공","로봇"],
 normal:["놀이공원","보물지도","우주정거장","마법사","잠수함","캠핑","롤러코스터","노래방","무인도","해적선","화산폭발","비밀요원","유령의 집","회전초밥","스케이트보드","벚꽃놀이","시간여행","교통체증","생일파티","사진작가","택배기사","소방관","요리사","우주비행사","치과의사","탐정","발명가","마술사","영화감독","DJ","번지점프","스카이다이빙","서핑","스키","낚시","등산","눈싸움","숨바꼭질","줄다리기","보드게임","졸업식","결혼식","운동회","콘서트","패션쇼","면접","시험공부","야근","지각","방학","도서관","동물원","수족관","박물관","백화점","공항","편의점","찜질방","놀이방","옥상","로봇청소기","자판기","드론","3D프린터","자동문","엘리베이터","에스컬레이터","인형뽑기","무선이어폰","셀카봉","좀비","뱀파이어","늑대인간","외계인","투명인간","슈퍼히어로","괴물","용","천사","악마"],
 hard:["작심삼일","이심전심","전화위복","동문서답","일석이조","금상첨화","고진감래","유유상종","자업자득","설상가상","우물 안 개구리","등잔 밑이 어둡다","하늘의 별 따기","그림의 떡","식은 죽 먹기","꿩 대신 닭","소 잃고 외양간 고치기","백문이 불여일견","가는 날이 장날","원숭이도 나무에서 떨어진다","나비효과","평행우주","선의의 거짓말","첫인상","세대차이","집단지성","인공지능","기후변화","무중력","데자뷔","번아웃","월요병","눈치게임","결정장애","현실도피","시간낭비","과소비","완벽주의","자존심","질투","자유","평화","용기","희망","절망","행복","외로움","후회","긴장감","책임감","시간이 금이다","침묵은 금이다","기회는 준비된 자에게 온다","세월이 약이다","시작이 반이다","아는 길도 물어가라","티끌 모아 태산","고래 싸움에 새우 등 터진다","낮말은 새가 듣고 밤말은 쥐가 듣는다","가는 말이 고와야 오는 말이 곱다","인터넷 중독","가상현실","타임머신","복제인간","기억상실","운명의 장난","꿈속의 꿈","세상의 끝","미래에서 온 편지","과거로 돌아가기","눈치 없는 사람","웃픈 상황","말문이 막히다","머리가 하얘지다","발등에 불이 떨어지다","하늘이 무너지다","손에 땀을 쥐다","입이 무겁다","귀가 얇다","발이 넓다"]
};
function makeCode(){let x;do{x="";for(let i=0;i<6;i++)x+=CHARS[Math.floor(Math.random()*CHARS.length)]}while(rooms.has(x));return x}
function clean(x,n=12){return String(x||"").trim().replace(/\s+/g," ").slice(0,n)}
function randomWord(){const levels=["easy","normal","hard"],level=levels[Math.floor(Math.random()*levels.length)],list=WORDS[level];return list[Math.floor(Math.random()*list.length)]}
function directMode(r){return r.players.length%2===1&&r.settings.oddMode==="direct"}
function pub(r){return{code:r.code,hostId:r.hostId,status:r.status,settings:r.settings,players:r.players.map(p=>({id:p.id,name:p.name})),chat:r.chat||[]}}
function broadcast(r){io.to(r.code).emit("room",pub(r))}
function input(r){
 const i=r.turnIndex;
 if(directMode(r)){
  if(i===0)return{type:"wordEntry",value:""};
  if(i===1)return{type:"word",value:r.word};
 }
 return i===0?{type:"word",value:r.word}:r.chain[r.chain.length-1];
}
function action(r){
 const i=r.turnIndex,n=r.players.length;
 if(directMode(r)&&i===0)return"setword";
 if(i===n-1)return"guess";
 if(i===0)return"draw";
 const v=input(r);
 if(v.type==="word"||v.type==="text")return"draw";
 if(!directMode(r)&&n%2===1&&i===n-2&&v.type==="drawing")return"draw";
 return"guess";
}
function nextTurn(r){
 if(r.turnIndex>=r.players.length)return finish(r);
 const p=r.players[r.turnIndex],a=action(r),inp=input(r);
 r.open=true;r.ends=Date.now()+r.settings.seconds*1000;
 io.to(r.code).emit("progress",{turn:r.turnIndex+1,total:r.players.length,name:p.name,ends:r.ends});
 io.to(p.id).emit("turn",{
  action:a,input:inp,ends:r.ends,final:r.turnIndex===r.players.length-1,
  bridge:!directMode(r)&&r.players.length%2===1&&r.turnIndex===r.players.length-2&&inp.type==="drawing"
 });
 clearTimeout(r.timer);
 const fallback=a==="draw"?{type:"drawing",value:""}:a==="setword"?{type:"word",value:""}:{type:"text",value:"(시간 초과)"};
 r.timer=setTimeout(()=>save(r,p.id,fallback),r.settings.seconds*1000+800);
}
function save(r,id,d){
 if(!r.open||r.players[r.turnIndex]?.id!==id)return;
 r.open=false;clearTimeout(r.timer);
 const p=r.players[r.turnIndex],a=action(r);
 if(a==="setword"){
  const value=clean(d?.value,30)||randomWord();
  r.word=value;
  r.chain.push({type:"prompt",value,name:p.name});
 }else if(a==="draw"){
  const value=String(d?.value||"");
  if(value&&!value.startsWith("data:image/"))return;
  r.chain.push({type:"drawing",value,name:p.name});
 }else{
  r.chain.push({type:"text",value:clean(d?.value,60)||"(무응답)",name:p.name});
 }
 r.turnIndex++;
 setTimeout(()=>nextTurn(r),500);
}
function finish(r){
 r.status="result";r.open=false;
 io.to(r.code).emit("result",{word:r.word,chain:r.chain});
 broadcast(r);
}

io.on("connection",s=>{
 s.on("create",(d,cb)=>{
  const name=clean(d.name);
  if(!name)return cb({ok:false,msg:"닉네임을 입력하세요."});
  const code=makeCode(),r={
   code,hostId:s.id,status:"lobby",
   settings:{seconds:30,oddMode:"direct"},
   players:[{id:s.id,name}],chain:[],turnIndex:0,chat:[]
  };
  rooms.set(code,r);s.join(code);s.data.code=code;
  cb({ok:true,me:s.id,room:pub(r)});broadcast(r);
 });
 s.on("join",(d,cb)=>{
  const code=clean(d.code,6).toUpperCase(),name=clean(d.name),r=rooms.get(code);
  if(!r)return cb({ok:false,msg:"방을 찾을 수 없습니다."});
  if(r.status!=="lobby")return cb({ok:false,msg:"이미 시작한 방입니다."});
  if(r.players.length>=12)return cb({ok:false,msg:"방이 가득 찼습니다."});
  if(!name)return cb({ok:false,msg:"닉네임을 입력하세요."});
  if(r.players.some(p=>p.name.toLowerCase()===name.toLowerCase()))return cb({ok:false,msg:"같은 닉네임이 있습니다."});
  r.players.push({id:s.id,name});s.join(code);s.data.code=code;
  cb({ok:true,me:s.id,room:pub(r)});broadcast(r);
 });
 s.on("settings",(d,cb=()=>{})=>{
  const r=rooms.get(s.data.code);
  if(!r||r.hostId!==s.id||r.status!=="lobby")return;
  const sec=+d.seconds,oddMode=d.oddMode||"direct";
  if(![20,30,40,50,60].includes(sec)||!["direct","bridge"].includes(oddMode))return;
  r.settings={seconds:sec,oddMode};
  broadcast(r);cb({ok:true});
 });
 s.on("start",(_,cb)=>{
  const r=rooms.get(s.data.code);
  if(!r||r.hostId!==s.id)return cb({ok:false,msg:"방장만 시작할 수 있습니다."});
  if(r.players.length<4)return cb({ok:false,msg:"4명 이상 필요합니다."});
  r.chain=[];r.turnIndex=0;r.status="playing";r.word="";
  for(let i=r.players.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [r.players[i],r.players[j]]=[r.players[j],r.players[i]];
  }
  if(!directMode(r))r.word=randomWord();
  broadcast(r);cb({ok:true});setTimeout(()=>nextTurn(r),500);
 });
 s.on("submit",d=>{const r=rooms.get(s.data.code);if(r)save(r,s.id,d)});
 s.on("chat",d=>{
  const r=rooms.get(s.data.code),p=r?.players.find(p=>p.id===s.id);
  if(!r||!p)return;
  const message=clean(d?.text,200);
  if(!message)return;
  const item={name:p.name,text:message};
  r.chat=r.chat||[];r.chat.push(item);
  if(r.chat.length>50)r.chat.shift();
  io.to(r.code).emit("chat",item);
 });
 s.on("lobby",()=>{
  const r=rooms.get(s.data.code);
  if(r&&r.hostId===s.id&&r.status==="result"){
   r.status="lobby";r.chain=[];r.turnIndex=0;r.word="";
   broadcast(r);
  }
 });
 s.on("disconnect",()=>{
  const r=rooms.get(s.data.code);
  if(!r)return;
  if(r.status==="lobby"){
   r.players=r.players.filter(p=>p.id!==s.id);
   if(!r.players.length)rooms.delete(r.code);
   else{if(r.hostId===s.id)r.hostId=r.players[0].id;broadcast(r)}
  }
 });
});

const PORT=process.env.PORT||3000;
server.listen(PORT,"0.0.0.0",()=>console.log("텔레파시 스케치 서버 실행:",PORT));
