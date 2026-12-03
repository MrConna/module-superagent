// 这份模块自己的真读断言：改数据源时改这一份，不要删 smoke.mjs 里那一整段。
//
// `assertModule()` 只在这里拿到真东西（路由表与 check），想验什么就写什么：
// 卡片画的数从哪来，这里真的调一次 —— `check` 的十五条判据一条都不碰这条。

export async function assertModule({ check, routes, UNIT_ID }) {
  const route = `${UNIT_ID}/queue`;
  if (typeof routes[route] !== 'function') {
    check(`真读路由 ${route} 还在`, false, '改数据源时把 smoke.assert.mjs 的断言一起改掉，别静默跳过');
    return;
  }

  const answer = await routes[route](new URLSearchParams({ path: '/work/somewhere' }));
  check(
    '没写过的队列读得回来：ok，空队列，计数从零起',
    answer?.ok === true && answer.view.blank === true && answer.view.counters.screened === 0,
    JSON.stringify(answer?.view ?? answer?.error),
  );
  check(
    '读的是那个工作区自己的账（别的工作区写过的条目不会串过来）',
    answer?.view?.running.length === 0 && answer?.view?.attention.length === 0,
    JSON.stringify(answer?.view),
  );
  check(
    '不告诉它看哪个工作区时回一句错误、而不是抛',
    (await routes[route](new URLSearchParams()))?.ok === false,
  );
}
