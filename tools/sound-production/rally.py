"""One rally signal per native successful once-per-battle action.
Use three already independently verified CC0 raw takes, no new sources."""
def rally(D,L,R):
    # Horn is the foreground signal; retaking the line is suggested by brief armour
    # rattle after the call. Distinguish from the existing Rallying Cry spell.
    D['battle.rally-1']=[L('fs:horn',1,0,1.12),L(R('inventory/chainmail2'),.42,.39,.87),L(R('inventory/chainmail1'),.32,.56,1.1)]
    D['battle.rally-2']=[L('fs:horn',1,0,.98),L(R('inventory/chainmail1'),.40,.32,.94),L(R('inventory/chainmail2'),.34,.52,1.13)]
